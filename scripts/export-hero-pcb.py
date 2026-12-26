"""Prépare les données de la carte MEANano V3.1 affichée en 3D sur la page d'accueil.

Lit le fichier KiCad et n'en garde que la géométrie utile : pistes, plans, pastilles, perçages, sérigraphie,
position des composants et quelques trajets de signaux. Le fichier KiCad n'est pas dans ce dépôt.

Utilisation, avec le Python fourni par KiCad 9 ou plus récent :
    python.exe scripts/export-hero-pcb.py carte.kicad_pcb src/three/pcb

Deux fichiers : meananoTop.json (ce qu'on voit d'abord, la face du dessus) et meananoInner.json (les autres
couches et les trajets, chargés juste après).

Unité : le centième de millimètre. Origine : coin haut gauche de la carte, y vers le bas, vue de dessus.
Une ligne brisée est écrite « x0, y0, dx1, dy1, dx2, dy2… » pour rester courte.
"""

import collections
import heapq
import json
import math
import sys

import pcbnew

COPPER = [pcbnew.F_Cu, pcbnew.In1_Cu, pcbnew.In2_Cu, pcbnew.B_Cu]

# Trajets montrés par les impulsions : (départ, arrivée), chacun « composant.broche »
SIGNALS = [
    ("J102.1", "K1.4"),
    ("K1.3", "IC210.8"),
    ("IC210.4", "IC206.8"),
    ("IC201.8", "IC205.4"),
    ("IC205.8", "J103.1"),
    ("J103.1", "J110.1"),
    ("J109.9", "IC201.15"),
    ("J108.6", "IC206.16"),
    ("J111.3", "IC201.13"),
    ("IC310.8", "J103.2"),
]

board = pcbnew.LoadBoard(sys.argv[1])
# Le contour est un rectangle : on prend le milieu de son trait
edge = next(d for d in board.GetDrawings() if d.GetLayer() == pcbnew.Edge_Cuts)
X0, Y0 = edge.GetStart().x, edge.GetStart().y


def u(value):
    return round(value / 10_000)


def pt(p):
    return (u(p.x - X0), u(p.y - Y0))


def exact(p):
    return ((p.x - X0) / 10_000, (p.y - Y0) / 10_000)


def step(value):
    """Arrondi à 0,02 mm : largement sous ce que l'écran peut montrer."""
    return round(value / 2) * 2


def simplify(points, tol):
    """Douglas-Peucker."""
    if len(points) < 3:
        return points
    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = points[a]
        bx, by = points[b]
        dx, dy = bx - ax, by - ay
        norm = math.hypot(dx, dy)
        worst, index = tol, None
        for i in range(a + 1, b):
            px, py = points[i]
            d = abs((px - ax) * dy - (py - ay) * dx) / norm if norm else math.hypot(px - ax, py - ay)
            if d > worst:
                worst, index = d, i
        if index is not None:
            keep[index] = True
            stack += [(a, index), (index, b)]
    return [p for p, k in zip(points, keep) if k]


def delta(points):
    """Écarts arrondis par rapport au départ : deux formes identiques donnent la même suite, donc se compressent."""
    x0, y0 = points[0]
    rel = [(step(x - x0), step(y - y0)) for x, y in points]
    out = [round(x0), round(y0)]
    for (ax, ay), (bx, by) in zip(rel, rel[1:]):
        if (ax, ay) != (bx, by):
            out += [bx - ax, by - ay]
    return out


def chain(segments):
    """Assemble des segments bout à bout en lignes brisées."""
    ends = collections.defaultdict(set)
    for i, (a, b) in enumerate(segments):
        ends[a].add(i)
        ends[b].add(i)
    used = set()
    lines = []
    for i, (a, b) in enumerate(segments):
        if i in used:
            continue
        used.add(i)
        line = [a, b]
        for head in (False, True):
            while True:
                tip = line[0] if head else line[-1]
                nxt = next((j for j in ends[tip] if j not in used), None)
                if nxt is None:
                    break
                used.add(nxt)
                p, q = segments[nxt]
                other = q if p == tip else p
                line.insert(0, other) if head else line.append(other)
        lines.append(line)
    return lines


def by_width(groups, tol):
    out = []
    for width, segments in sorted(groups.items()):
        lines = [delta(simplify(line, tol)) for line in chain(segments)]
        out.append([width, lines])
    return out


# --- Cuivre : pistes et plans -------------------------------------------------
tracks = {layer: collections.defaultdict(list) for layer in COPPER}
vias = []
for t in board.GetTracks():
    if t.GetClass() == "PCB_VIA":
        vias.append([*pt(t.GetPosition()), u(t.GetWidth(pcbnew.F_Cu)), u(t.GetDrillValue())])
    else:
        a, b = pt(t.GetStart()), pt(t.GetEnd())
        if a != b:
            tracks[t.GetLayer()][u(t.GetWidth())].append((a, b))


def contour(chain_shape):
    points = [exact(chain_shape.CPoint(i)) for i in range(chain_shape.PointCount())]
    xs, ys = [p[0] for p in points], [p[1] for p in points]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    r = (max(xs) - min(xs)) / 2
    if len(points) > 12 and all(abs(math.hypot(x - cx, y - cy) - r) < 3 for x, y in points):
        return [round(cx), round(cy), round(r)]
    # Départ au coin le plus haut à gauche, pour que les formes répétées commencent au même endroit
    first = min(range(len(points)), key=lambda i: (round(points[i][0] + points[i][1]), points[i][1]))
    points = points[first:] + points[:first]
    return delta(simplify(points + [points[0]], 3.5)[:-1])


def plane(layer):
    """Contours pleins puis trous ; trois nombres = un cercle (centre, rayon)."""
    out = []
    for zone in board.Zones():
        if not zone.IsOnLayer(layer):
            continue
        poly = pcbnew.SHAPE_POLY_SET(zone.GetFilledPolysList(layer))
        poly.Unfracture()
        for i in range(poly.OutlineCount()):
            out.append([contour(poly.COutline(i))] + [contour(poly.CHole(i, h)) for h in range(poly.HoleCount(i))])
    return out


# --- Pastilles et perçages ----------------------------------------------------
smd = {pcbnew.F_Cu: [], pcbnew.B_Cu: []}
through = []
holes = []
for fp in board.GetFootprints():
    if fp.GetReference().startswith("H") and fp.GetReference()[1:].isdigit():
        # Trou de fixation : diamètre de la collerette (0 si le trou n'est pas métallisé), diamètre percé
        ring = max((u(p.GetSize(pcbnew.F_Cu).x) for p in fp.Pads() if p.GetAttribute() != pcbnew.PAD_ATTRIB_NPTH), default=0)
        drill = max(u(p.GetDrillSize().x) for p in fp.Pads())
        holes.append([*pt(fp.GetPosition()), ring, drill])
        continue
    for p in fp.Pads():
        x, y = pt(p.GetPosition())
        size = p.GetSize(pcbnew.F_Cu)
        w, h = u(size.x), u(size.y)
        if round(p.GetOrientationDegrees() / 90) % 2:
            w, h = h, w
        drill = u(p.GetDrillSize().x)
        if p.GetAttribute() == pcbnew.PAD_ATTRIB_NPTH:
            holes.append([x, y, 0, drill])
        elif drill:
            through.append([x, y, w, h, drill, int(p.GetShape(pcbnew.F_Cu) == pcbnew.PAD_SHAPE_CIRCLE)])
        else:
            smd[pcbnew.F_Cu if p.IsOnLayer(pcbnew.F_Cu) else pcbnew.B_Cu].append([x, y, w, h])

# --- Sérigraphie --------------------------------------------------------------
silk = {pcbnew.F_SilkS: collections.defaultdict(list), pcbnew.B_SilkS: collections.defaultdict(list)}


def silk_line(layer, width, points):
    for a, b in zip(points, points[1:]):
        if a != b:
            silk[layer][width].append((a, b))


def arc_points(cx, cy, r, start, sweep):
    n = max(6, round(abs(sweep) / 15))
    return [(round(cx + r * math.cos(math.radians(start + sweep * i / n))), round(cy + r * math.sin(math.radians(start + sweep * i / n)))) for i in range(n + 1)]


def text_strokes(item):
    """Traits de la police de KiCad."""
    compound = item.GetEffectiveTextShape()  # à garder en vie pendant la lecture
    shapes = [s.Cast() for s in compound.GetSubshapes()]
    return [(s.GetStart(), s.GetEnd(), u(s.GetWidth())) for s in shapes]


def add_silk(item):
    layer = item.GetLayer()
    if layer not in silk:
        return
    if item.GetClass() in ("PCB_TEXT", "PCB_FIELD"):
        if not item.IsVisible() or not item.GetText():
            return
        for a, b, width in text_strokes(item):
            silk_line(layer, width, [exact(a), exact(b)])
        return
    if item.GetClass() != "PCB_SHAPE":
        return
    width = u(item.GetWidth())
    shape = item.GetShape()
    if shape == pcbnew.SHAPE_T_SEGMENT:
        silk_line(layer, width, [exact(item.GetStart()), exact(item.GetEnd())])
    elif shape == pcbnew.SHAPE_T_RECT:
        (ax, ay), (bx, by) = pt(item.GetStart()), pt(item.GetEnd())
        silk_line(layer, width, [(ax, ay), (bx, ay), (bx, by), (ax, by), (ax, ay)])
    elif shape == pcbnew.SHAPE_T_CIRCLE:
        silk_line(layer, width, arc_points(*pt(item.GetCenter()), u(item.GetRadius()), 0, 360))
    elif shape == pcbnew.SHAPE_T_ARC:
        c = pt(item.GetCenter())
        s = item.GetStart()
        start = math.degrees(math.atan2(s.y - item.GetCenter().y, s.x - item.GetCenter().x))
        silk_line(layer, width, arc_points(*c, u(item.GetRadius()), start, item.GetArcAngle().AsDegrees()))
    elif shape == pcbnew.SHAPE_T_POLY:
        outline = item.GetPolyShape().COutline(0)
        points = [pt(outline.CPoint(i)) for i in range(outline.PointCount())]
        silk_line(layer, max(width, 10), points + [points[0]])
    else:
        print("forme de sérigraphie ignorée", item.GetShapeStr(), file=sys.stderr)


for d in board.GetDrawings():
    if d.GetClass() == "PCB_TEXT" and "\n" in d.GetText() and d.GetText().startswith("MEANano"):
        # Sous le nom de la carte, la ligne d'initiales n'est pas publiée
        strokes = text_strokes(d)
        ys = [p.y for a, b, _ in strokes for p in (a, b)]
        middle = (min(ys) + max(ys)) / 2
        for a, b, width in strokes:
            if max(a.y, b.y) < middle:
                silk_line(d.GetLayer(), width, [exact(a), exact(b)])
        continue
    add_silk(d)
for fp in board.GetFootprints():
    for item in fp.GraphicalItems():
        add_silk(item)
    for field in fp.GetFields():
        add_silk(field)

# --- Composants ---------------------------------------------------------------
# D1 (diode) est dessinée sur la carte, mais absente de la photo de la carte fabriquée : ses pastilles restent
# nues. K1 (relais) n'est pas sur la photo non plus, mais il a été soudé après. On ne peut pas se fier à la mention « ne pas monter » du fichier, qui couvre
# aussi des connecteurs bien présents.
KINDS = {
    "SOP65P640X120-16N": "tssop",
    "C_0805_2012Metric": "cap",
    "R_0805_2012Metric": "res",
    "LEDC1006X25N": "led",
    "1-1337445-0": "bnc",
    "DIP762W47P254L478H340Q4N": "relay",
    "110990030": "grove",
    "PTS645SK702LFS": "button",
    "MP008514": "terminal",
    "1725656": "terminal",
    "PinHeader_2x16_P2.54mm_Vertical": "header",
    "PinHeader_1x08_P2.54mm_Vertical": "header",
    "PinHeader_1x02_P2.54mm_Vertical": "jumper",
    "PinHeader_1x15_P2.54mm_Vertical": "nano",
}
parts = []
for fp in sorted(board.GetFootprints(), key=lambda f: f.GetReference()):
    kind = KINDS.get(str(fp.GetFPID().GetLibItemName()))
    if not kind:
        continue
    pads = [pt(p.GetPosition()) for p in fp.Pads() if p.GetNumber()]
    xs, ys = [p[0] for p in pads], [p[1] for p in pads]
    value = fp.GetValue() if kind in ("tssop", "res") else ""
    # Centre des broches, étendue des broches, broche 1, face (0 dessus, 1 dessous)
    parts.append([kind, fp.GetReference(), value, round((min(xs) + max(xs)) / 2), round((min(ys) + max(ys)) / 2), max(xs) - min(xs), max(ys) - min(ys), *pads[0], int(fp.IsFlipped())])

# --- Trajets réels des impulsions ----------------------------------------------
nodes = collections.defaultdict(list)


def link(a, b, cost):
    nodes[a].append((b, cost))
    nodes[b].append((a, cost))


pads_by_name = {}
pad_shapes = []
for fp in board.GetFootprints():
    for p in fp.Pads():
        layers = [i for i, layer in enumerate(COPPER) if p.IsOnLayer(layer)]
        name = f"{fp.GetReference()}.{p.GetNumber()}"
        node = ("pad", name)
        pads_by_name.setdefault(name, (node, pt(p.GetPosition()), layers))
        pad_shapes.append((p, node, layers))


def attach(net, point, raw, index):
    """Relie l'extrémité d'une piste aux pastilles qu'elle touche."""
    for p, node, layers in pad_shapes:
        if index in layers and p.GetNetname() == net and p.HitTest(raw):
            link((point, index, net), node, 1)


for t in board.GetTracks():
    net = t.GetNetname()
    if t.GetClass() == "PCB_VIA":
        p = pt(t.GetPosition())
        for i in range(3):
            link((p, i, net), (p, i + 1, net), 30)
        continue
    i = COPPER.index(t.GetLayer())
    a, b = pt(t.GetStart()), pt(t.GetEnd())
    link((a, i, net), (b, i, net), math.dist(a, b))
    attach(net, a, t.GetStart(), i)
    attach(net, b, t.GetEnd(), i)
# Raccords en T : une piste qui finit au milieu d'une autre
for t in board.GetTracks():
    if t.GetClass() == "PCB_VIA":
        continue
    i, net = COPPER.index(t.GetLayer()), t.GetNetname()
    for key in [k for k in nodes if k[0] != "pad" and k[1] == i and k[2] == net]:
        a, b = pt(t.GetStart()), pt(t.GetEnd())
        x, y = key[0]
        raw = pcbnew.VECTOR2I(X0 + x * 10_000, Y0 + y * 10_000)
        if key[0] not in (a, b) and t.HitTest(raw):
            link(key, (a, i, net), math.dist(key[0], a))
            link(key, (b, i, net), math.dist(key[0], b))


def route(start, end):
    source, target = pads_by_name[start], pads_by_name[end]
    best, queue, back, n = {source[0]: 0}, [(0, 0, source[0])], {}, 0
    while queue:
        cost, _, node = heapq.heappop(queue)
        if node == target[0]:
            break
        if cost > best[node]:
            continue
        for other, extra in nodes[node]:
            if cost + extra < best.get(other, math.inf):
                best[other] = cost + extra
                back[other] = node
                n += 1
                heapq.heappush(queue, (cost + extra, n, other))
    if target[0] not in back:
        print("trajet introuvable", start, end, file=sys.stderr)
        return None
    path = [target[0]]
    while path[-1] in back:
        path.append(back[path[-1]])
    path.reverse()
    points = [[*k[0], k[1]] for k in path if k[0] != "pad"]
    points.insert(0, [*source[1], points[0][2]])
    points.append([*target[1], points[-1][2]])
    flat = []
    for p in points:
        if flat[-3:] != p:
            flat += p
    return flat


signals = [r for r in (route(a, b) for a, b in SIGNALS) if r]

top = {
    "size": [u(edge.GetEnd().x - X0), u(edge.GetEnd().y - Y0)],
    "tracks": by_width(tracks[pcbnew.F_Cu], 0.6),
    "vias": vias,
    "smd": [smd[pcbnew.F_Cu], smd[pcbnew.B_Cu]],
    "through": through,
    "holes": holes,
    "silk": by_width(silk[pcbnew.F_SilkS], 2),
    "parts": parts,
}
inner = {
    "tracks": [by_width(tracks[layer], 0.6) for layer in COPPER[1:]],
    "planes": [plane(pcbnew.In1_Cu), plane(pcbnew.In2_Cu)],
    "silk": by_width(silk[pcbnew.B_SilkS], 2),
    "signals": signals,
}
for name, content in (("meananoTop", top), ("meananoInner", inner)):
    with open(f"{sys.argv[2]}/{name}.json", "w", encoding="utf-8", newline="\n") as f:
        json.dump(content, f, separators=(",", ":"), ensure_ascii=False)
        f.write("\n")
