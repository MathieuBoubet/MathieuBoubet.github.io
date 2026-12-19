import React, { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, Pause, Play, Radio, ShieldCheck, Sun, Thermometer, Waves } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { SimulatorKind } from '../../content/projects/schema';

interface ProjectSimulatorProps {
  kind: SimulatorKind;
}

/* ============================================================================
 * 1. STAGE UTOKYO — Protection PhotoMOS AQY212EH & Ionisation AC (Agilent 4294A)
 * ========================================================================== */
const TokyoPhotoMosSim: React.FC = () => {
  const { t } = useLanguage();
  const [version, setVersion] = useState<'v1' | 'v31'>('v31');
  const [faultActive, setFaultActive] = useState(false);
  const [immersionMin, setImmersionMin] = useState(15);

  // Real measured AC impedance drop in saline medium: 1.0 MΩ -> 700 kΩ over 30 min
  const impedanceKOhm = Math.round(1000 - (immersionMin / 30) * 300);
  const muxDamaged = version === 'v1' && faultActive;
  const photomosTripped = version === 'v31' && faultActive;

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-pcb" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
            {t(
              'Simulateur · Protection PhotoMOS (AQY212EH) & Ionisation AC',
              'Interactive Demo · PhotoMOS Protection (AQY212EH) & AC Ionization'
            )}
          </span>
        </div>
        <div className="flex rounded-md border border-hairline bg-paper p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setVersion('v1')}
            className={`rounded px-2.5 py-1 transition-colors ${
              version === 'v1' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
            }`}
          >
            {t('Carte V1 (Directe)', 'Board V1 (Direct)')}
          </button>
          <button
            type="button"
            onClick={() => setVersion('v31')}
            className={`rounded px-2.5 py-1 transition-colors ${
              version === 'v31' ? 'bg-pcb text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {t('Carte V3.1 (PhotoMOS)', 'Board V3.1 (PhotoMOS)')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-hairline bg-paper p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-ink">
                {t('Injection défaut séquençage alim.', 'Power-sequencing fault test')}
              </span>
              <button
                type="button"
                onClick={() => setFaultActive((p) => !p)}
                className={`rounded-md px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                  faultActive
                    ? 'bg-rose-600 text-white'
                    : 'border border-hairline bg-surface text-ink hover:border-rose-500/60'
                }`}
              >
                {faultActive
                  ? t('Défaut ACTIF (+5V prématuré)', 'Fault ACTIVE (Early +5V)')
                  : t('Simuler surtension', 'Trigger overvoltage')}
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {t(
                "Simule l'erreur de séquençage d'alimentation ayant détruit un multiplexeur TMUX6209PWR sur la V1, puis la coupure galvanique apportée par le relais statique AQY212EH sur la V3.1.",
                'Simulates the power-sequencing error that destroyed a TMUX6209PWR multiplexer on V1, and the opto-isolated protection added with AQY212EH on V3.1.'
              )}
            </p>
          </div>

          <div className="rounded-lg border border-hairline bg-paper p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="text-muted">
                {t('Durée immersion milieu salin (Agilent 4294A)', 'Saline immersion time (Agilent 4294A)')}
              </span>
              <span className="tabular-nums font-bold text-ink">{immersionMin} min</span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              value={immersionMin}
              onChange={(e) => setImmersionMin(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
              <span>0 min (1,00 MΩ)</span>
              <span>15 min (850 kΩ)</span>
              <span>30 min (700 kΩ)</span>
            </div>
          </div>
        </div>

        {/* Live Telemetry Status */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-stage-border bg-stage p-4 text-[#F4F3EE]">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA8B6]">
              {t('État Multiplexeur TMUX6209PWR', 'TMUX6209PWR Multiplexer Status')}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                muxDamaged
                  ? 'bg-rose-500/20 text-rose-400'
                  : photomosTripped
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-emerald-500/20 text-emerald-400'
              }`}
            >
              {muxDamaged && <AlertTriangle size={12} />}
              {muxDamaged
                ? t('CLAQUAGE THERMIQUE', 'THERMAL FAILURE')
                : photomosTripped
                  ? t('ISOLÉ PAR PHOTOMOS', 'PHOTOMOS ISOLATED')
                  : t('NOMINAL · AC CAPA', 'NOMINAL · AC CAPA')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="rounded bg-white/5 p-3">
              <div className="text-[10px] text-[#9CA8B6]">IMPÉDANCE |Z|</div>
              <div className="tabular-nums mt-0.5 text-lg font-bold text-[#34D399]">
                {muxDamaged ? 'SHORT' : `${impedanceKOhm} kΩ`}
              </div>
              <div className="text-[10px] text-[#9CA8B6]">
                {t('Décroissance ionisation AC', 'AC ionization drift')}
              </div>
            </div>
            <div className="rounded bg-white/5 p-3">
              <div className="text-[10px] text-[#9CA8B6]">AQY212EH RELAY</div>
              <div className="mt-0.5 text-lg font-bold text-[#FBBF24]">
                {version === 'v1'
                  ? t('ABSENT', 'NONE')
                  : photomosTripped
                    ? t('OUVERT (∞ Ω)', 'OPEN (∞ Ω)')
                    : 'ON · 0.8 Ω'}
              </div>
              <div className="text-[10px] text-[#9CA8B6]">Break-before-make 0.4 s</div>
            </div>
          </div>

          <p className="font-mono text-[11px] leading-relaxed text-[#B2B7BF]">
            {muxDamaged
              ? t(
                  'Sans isolation galvanique, le courant de latch-up traverse le substrat du TMUX6209PWR et provoque sa destruction.',
                  'Without galvanic isolation, latch-up current flows through TMUX6209PWR substrate causing permanent failure.'
                )
              : photomosTripped
                ? t(
                    "Le relais opto-isolé PhotoMOS bloque instantanément la surtension sans introduire de capacité parasite en mode nominal.",
                    'The opto-isolated PhotoMOS solid-state relay blocks overvoltage cleanly without distorting nominal AC impedance.'
                  )
                : t(
                    `Comportement capacitif validé à l'Agilent 4294A. Après ${immersionMin} min en milieu salin, |Z| vaut ${impedanceKOhm} kΩ.`,
                    `Capacitive behavior verified on Agilent 4294A. After ${immersionMin} min in saline fluid, |Z| measures ${impedanceKOhm} kΩ.`
                  )}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. PTUT LABO IMS — Monitoring In-Situ Brasures (72 Voies Capacitives)
 * ========================================================================== */
const PtutBrasuresSim: React.FC = () => {
  const { t } = useLanguage();
  const [config, setConfig] = useState<'legacy' | 'optimal'>('optimal');
  const [crackedCaps, setCrackedCaps] = useState(3);

  // Physics model matching Mathieu's SPICE uSimmics & Monte-Carlo verification
  const fHz = config === 'optimal' ? 75 : 1612;
  const rOhm = config === 'optimal' ? 22000 : 2000;
  const activeCaps = 15 - crackedCaps;
  const cEq = activeCaps * 4.7e-9; // 4.7 nF per MLCC
  const omega = 2 * Math.PI * fHz;
  const zCap = cEq > 0 ? 1 / (omega * cEq) : 1e9;
  const zBranch = Math.sqrt(rOhm * rOhm + zCap * zCap);
  const z72 = zBranch / 72;
  const vBusRatio = z72 / (50 + z72); // 50 ohm GBF source impedance
  const vBusPct = (vBusRatio * 100).toFixed(1);
  const iGbfMa = ((10 / (50 + z72)) * 1000).toFixed(1);
  const vResRatio = cEq > 0 ? rOhm / zBranch : 0;
  const vMeasured = (vResRatio * vBusRatio * 10).toFixed(3);
  const ratiometricH = (vResRatio * 100).toFixed(2);
  const overloaded = Number(iGbfMa) > 50;

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-pcb" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
            {t(
              'Simulateur · Pont Capacitif 72 Voies & Anti-Diaphonie',
              'Interactive Demo · 72-Channel Capacitive Bridge & Crosstalk'
            )}
          </span>
        </div>

        <div className="flex rounded-md border border-hairline bg-paper p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setConfig('legacy')}
            className={`rounded px-2.5 py-1 transition-colors ${
              config === 'legacy' ? 'bg-rose-600 text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {t('Préco initiale (1 612 Hz / 2 kΩ)', 'Legacy (1,612 Hz / 2 kΩ)')}
          </button>
          <button
            type="button"
            onClick={() => setConfig('optimal')}
            className={`rounded px-2.5 py-1 transition-colors ${
              config === 'optimal' ? 'bg-pcb text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {t('Optimum validé (75 Hz / 22 kΩ)', 'Validated Optimum (75 Hz / 22 kΩ)')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="rounded-lg border border-hairline bg-paper p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="text-muted">
                {t('Condensateurs MLCC fissurés (sur 15)', 'Cracked MLCC capacitors (of 15)')}
              </span>
              <span className="tabular-nums font-bold text-ink">{crackedCaps} / 15</span>
            </div>
            <input
              type="range"
              min={0}
              max={15}
              value={crackedCaps}
              onChange={(e) => setCrackedCaps(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {Array.from({ length: 15 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3.5 w-3.5 rounded-sm border transition-colors ${
                    i < activeCaps
                      ? 'border-pcb/50 bg-pcb/80'
                      : 'border-rose-500/40 bg-rose-500/20'
                  }`}
                  title={i < activeCaps ? 'MLCC OK (4.7 nF)' : 'MLCC Open (Fissure)'}
                />
              ))}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-muted">
            {t(
              'Le ratio ratiométrique H = V_R / V_bus annule mathématiquement toute dérive de tension bus (0,000 % de diaphonie inter-voies), validé sur 100 000 cartes Monte-Carlo.',
              'The ratiometric ratio H = V_R / V_bus mathematically eliminates bus voltage sag (0.000% inter-channel crosstalk), verified across 100,000 Monte-Carlo boards.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-lg border border-stage-border bg-stage p-4 font-mono text-[#F4F3EE] md:col-span-7">
          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">TENSION BUS (VS 50 Ω)</div>
            <div
              className={`tabular-nums mt-1 text-xl font-bold ${
                Number(vBusPct) < 60 ? 'text-rose-400' : 'text-[#34D399]'
              }`}
            >
              {vBusPct} %
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              {Number(vBusPct) < 60 ? t('Effondrement bus !', 'Bus collapse!') : t('Bus stable', 'Stable bus')}
            </div>
          </div>

          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">COURANT GBF 33220A</div>
            <div
              className={`tabular-nums mt-1 text-xl font-bold ${
                overloaded ? 'text-rose-400' : 'text-[#34D399]'
              }`}
            >
              {iGbfMa} mA
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              {overloaded ? t('Surcharge GBF', 'GBF overload') : t('Marge > 5×', '>5× margin')}
            </div>
          </div>

          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">RATIO H = V_R / V_BUS</div>
            <div className="tabular-nums mt-1 text-xl font-bold text-[#FBBF24]">
              {ratiometricH} %
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              V_R = {vMeasured} V · {activeCaps}×4.7 nF
            </div>
          </div>

          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">DIAPHONIE INTER-VOIES</div>
            <div className="tabular-nums mt-1 text-xl font-bold text-[#34D399]">
              {config === 'optimal' ? '0.000 %' : '~9.4 %'}
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              {config === 'optimal' ? 'Auto-cal t=0 : 100 %' : t('Couplage fort', 'High coupling')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. RADIOGONIOMÈTRE 144 MHz — Diagramme Polaire Interactif Antenne HB9CV
 * ========================================================================== */
const Hb9cvPolarSim: React.FC = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [targetDeg, setTargetDeg] = useState(52);
  const [antennaDeg, setAntennaDeg] = useState(30);
  const [sweeping, setSweeping] = useState(true);

  useEffect(() => {
    if (!sweeping) return;
    const id = window.setInterval(() => {
      setAntennaDeg((prev) => (prev + 2) % 360);
    }, 55);
    return () => window.clearInterval(id);
  }, [sweeping]);

  // Cardioid HB9CV normalized pattern (4.57 dBi forward, 7.61 dB Front/Back)
  const relRad = ((targetDeg - antennaDeg) * Math.PI) / 180;
  const patternLinear = 0.29 + 0.71 * Math.pow((1 + Math.cos(relRad)) / 2, 1.35);
  const gainDb = (4.57 + 20 * Math.log10(Math.max(patternLinear, 0.1))).toFixed(2);
  const bearingError = Math.abs((((targetDeg - antennaDeg + 540) % 360) - 180));
  const locked = bearingError <= 12;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const maxR = 96;

    ctx.fillStyle = '#0B0F14';
    ctx.fillRect(0, 0, size, size);

    // Polar rings
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 1;
    [0.33, 0.66, 1].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(cx - maxR, cy);
    ctx.lineTo(cx + maxR, cy);
    ctx.moveTo(cx, cy - maxR);
    ctx.lineTo(cx, cy + maxR);
    ctx.stroke();

    // HB9CV Cardioid Radiation Lobe oriented at antennaDeg
    ctx.beginPath();
    for (let deg = 0; deg <= 360; deg += 3) {
      const aRad = ((deg - 90) * Math.PI) / 180;
      const diff = ((deg - antennaDeg) * Math.PI) / 180;
      const mag = 0.29 + 0.71 * Math.pow((1 + Math.cos(diff)) / 2, 1.35);
      const r = mag * maxR;
      const x = cx + Math.cos(aRad) * r;
      const y = cy + Math.sin(aRad) * r;
      if (deg === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
    ctx.fill();
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Target RF Transmitter vector
    const tRad = ((targetDeg - 90) * Math.PI) / 180;
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(tRad) * maxR, cy + Math.sin(tRad) * maxR);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(cx + Math.cos(tRad) * (maxR - 4), cy + Math.sin(tRad) * (maxR - 4), 5, 0, Math.PI * 2);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();

    // Cardinal Labels
    ctx.fillStyle = '#9CA8B6';
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('0°', cx, 14);
    ctx.fillText('180°', cx, size - 6);
    ctx.fillText('90°', size - 14, cy + 3);
    ctx.fillText('270°', 16, cy + 3);
  }, [antennaDeg, targetDeg]);

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Radio size={16} className="text-copper" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
            {t(
              'Simulateur · Diagramme Polaire HB9CV (143,8 MHz)',
              'Interactive Demo · HB9CV Polar Radiation Pattern (143.8 MHz)'
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSweeping((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1 font-mono text-xs text-ink hover:border-pcb/60"
        >
          {sweeping ? <Pause size={12} /> : <Play size={12} />}
          {sweeping ? t('Pause balayage', 'Pause sweep') : t('Lancer balayage', 'Resume sweep')}
        </button>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <canvas
            ref={canvasRef}
            className="h-[240px] w-[240px] rounded-xl border border-stage-border"
          />
        </div>

        <div className="space-y-4 md:col-span-7">
          <div>
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Azimut émetteur 144 MHz (Cible)', '144 MHz Emitter Bearing')}</span>
              <span className="tabular-nums font-bold text-copper">{targetDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={targetDeg}
              onChange={(e) => setTargetDeg(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Orientation antenne HB9CV', 'HB9CV Antenna Heading')}</span>
              <span className="tabular-nums font-bold text-pcb">{antennaDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={antennaDeg}
              onChange={(e) => {
                setSweeping(false);
                setAntennaDeg(Number(e.target.value));
              }}
              className="w-full accent-emerald-600"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 font-mono">
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">GAIN REÇU</div>
              <div className="tabular-nums mt-0.5 text-base font-bold text-pcb">
                {Number(gainDb) >= 0 ? `+${gainDb}` : gainDb} dBi
              </div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">S11 (VNA)</div>
              <div className="tabular-nums mt-0.5 text-base font-bold text-ink">-14.2 dB</div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">VERROUILLAGE</div>
              <div
                className={`mt-0.5 text-sm font-bold ${
                  locked ? 'text-pcb' : 'text-muted'
                }`}
              >
                {locked ? t('LOCK ±12°', 'LOCK ±12°') : `Δ ${bearingError}°`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. SDR ICOM IC-705 — Décodeur Trames CI-V BCD & Échos Météores GRAVES
 * ========================================================================== */
const GravesCivSim: React.FC = () => {
  const { t } = useLanguage();
  const [freqKhz, setFreqKhz] = useState(143050);

  // Real Icom CI-V 5-byte Little-Endian BCD encoding (Hz resolution)
  const hzStr = String(freqKhz * 1000).padStart(10, '0');
  const bcdBytes = [
    hzStr.slice(8, 10),
    hzStr.slice(6, 8),
    hzStr.slice(4, 6),
    hzStr.slice(2, 4),
    hzStr.slice(0, 2),
  ];
  const civFrame = `FE FE A4 E0 05 ${bcdBytes.join(' ')} FD`;
  const onGraves = Math.abs(freqKhz - 143050) <= 2;

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Radio size={16} className="text-pcb" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
            {t(
              'Décodeur Live · Protocole CI-V BCD (Icom IC-705 @ 115 200 bauds)',
              'Live Decoder · CI-V BCD Protocol (Icom IC-705 @ 115,200 baud)'
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setFreqKhz(143050)}
          className="rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] text-pcb hover:border-pcb"
        >
          GRAVES 143.050 MHz
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-muted">{t('Fréquence VFO (VHF 143–146 MHz)', 'VFO Frequency (VHF 143–146 MHz)')}</span>
            <span className="tabular-nums font-bold text-ink">{(freqKhz / 1000).toFixed(3)} MHz</span>
          </div>
          <input
            type="range"
            min={143000}
            max={146000}
            step={5}
            value={freqKhz}
            onChange={(e) => setFreqKhz(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div className="rounded-lg border border-stage-border bg-stage p-4 font-mono text-[#F4F3EE]">
          <div className="text-[10px] uppercase tracking-wider text-[#9CA8B6]">
            {t('Trame série CI-V générée (Little-Endian BCD 5 octets)', 'Generated Serial CI-V Frame (5-Byte Little-Endian BCD)')}
          </div>
          <div className="mt-2 overflow-x-auto rounded bg-black/40 p-3 text-sm tracking-widest text-[#34D399]">
            {civFrame}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-[#9CA8B6]">
            <span className="rounded bg-white/5 px-2 py-1">FE FE : Preamble</span>
            <span className="rounded bg-white/5 px-2 py-1">A4 : IC-705</span>
            <span className="rounded bg-white/5 px-2 py-1">E0 : Host PC</span>
            <span className="rounded bg-white/5 px-2 py-1">05 : Set Freq</span>
            <span className="rounded bg-white/5 px-2 py-1 text-[#FBBF24]">
              {bcdBytes.join(' ')} : BCD LE
            </span>
            <span className="rounded bg-white/5 px-2 py-1">FD : EOM</span>
          </div>
          {onGraves && (
            <div className="mt-3 rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              {t(
                '✓ Accordé sur le radar spatial français GRAVES (143,050 MHz CW-R, span 2,5 kHz) — prêt pour la capture Waterfall 25 FPS des échos Doppler de météores.',
                '✓ Tuned to French GRAVES Space Surveillance Radar (143.050 MHz CW-R, 2.5 kHz span) — ready for 25 FPS Waterfall meteor Doppler capture.'
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. AQUASTAT ESP32 — Boucle 4–20 mA & Filtrage Variance Vagues (< 1.5 cm)
 * ========================================================================== */
const AquaStatSim: React.FC = () => {
  const { t } = useLanguage();
  const [levelCm, setLevelCm] = useState(64);
  const [waveAmpCm, setWaveAmpCm] = useState(0.8);
  const [cableBreak, setCableBreak] = useState(false);

  const setpointCm = 70;
  // Calibrated HW-685 equation matching main.cpp:214: courant_ma = (tension_v / 3.3) * 16.11 + 3.89
  const adcVolt = cableBreak ? 0.04 : (levelCm / 100) * 3.3;
  const loopMa = cableBreak ? 0 : (adcVolt / 3.3) * 16.11 + 3.89;
  const adcFault = cableBreak || adcVolt < 0.1 || adcVolt > 3.25;
  const isCalm = waveAmpCm < 1.5;

  let fsmState: { label: string; color: string; valve: boolean };
  if (adcFault) {
    fsmState = {
      label: t(
        'SECURITE_VERROUILLEE (Défaut sonde < 0.10 V ou > 3.25 V)',
        'SAFETY_LOCKED (Probe fault < 0.10 V or > 3.25 V)'
      ),
      color: 'text-rose-400',
      valve: false,
    };
  } else if (levelCm >= setpointCm) {
    fsmState = {
      label: t('AUTO · Niveau nominal atteint', 'AUTO · Target level reached'),
      color: 'text-[#34D399]',
      valve: false,
    };
  } else if (!isCalm) {
    fsmState = {
      label: t('AUTO · Attente calme (vagues ≥ 1.5 cm)', 'AUTO · Waiting calm water (waves ≥ 1.5 cm)'),
      color: 'text-[#FBBF24]',
      valve: false,
    };
  } else {
    fsmState = {
      label: t('AUTO · Remplissage actif (timeout 15 min)', 'AUTO · Filling active (15 min timeout)'),
      color: 'text-sky-400',
      valve: true,
    };
  }

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Waves size={16} className="text-pcb" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
            {t(
              'Simulateur · Boucle 4–20 mA TL-136 & Filtre Anti-Vagues ESP32',
              'Interactive Demo · 4–20 mA TL-136 Loop & ESP32 Wave Filter'
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setCableBreak((p) => !p)}
          className={`rounded-md px-3 py-1 font-mono text-xs font-semibold transition-colors ${
            cableBreak
              ? 'bg-rose-600 text-white'
              : 'border border-hairline bg-paper text-ink hover:border-rose-500/60'
          }`}
        >
          {cableBreak ? t('Réarmer REAZ', 'Manual REAZ Reset') : t('Simuler rupture câble', 'Simulate cable break')}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Niveau d’eau réel (Consigne 70 cm)', 'Water level (Setpoint 70 cm)')}</span>
              <span className="tabular-nums font-bold text-ink">{levelCm} cm</span>
            </div>
            <input
              type="range"
              min={30}
              max={95}
              value={levelCm}
              onChange={(e) => setLevelCm(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Agitation / Baigneurs (Seuil 1.5 cm)', 'Swimmer waves (Threshold 1.5 cm)')}</span>
              <span className="tabular-nums font-bold text-copper">±{waveAmpCm.toFixed(1)} cm</span>
            </div>
            <input
              type="range"
              min={0}
              max={4}
              step={0.1}
              value={waveAmpCm}
              onChange={(e) => setWaveAmpCm(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-stage-border bg-stage p-4 font-mono text-[#F4F3EE]">
          <div className="text-[11px] font-semibold">
            <span className={fsmState.color}>{fsmState.label}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded bg-white/5 p-2.5">
              <div className="text-[9.5px] text-[#9CA8B6]">BOUCLE TL-136</div>
              <div className="tabular-nums mt-0.5 text-base font-bold text-[#34D399]">
                {loopMa.toFixed(1)} mA
              </div>
            </div>
            <div className="rounded bg-white/5 p-2.5">
              <div className="text-[9.5px] text-[#9CA8B6]">ADC GPIO34</div>
              <div className="tabular-nums mt-0.5 text-base font-bold text-[#FBBF24]">
                {adcVolt.toFixed(2)} V
              </div>
            </div>
            <div className="rounded bg-white/5 p-2.5">
              <div className="text-[9.5px] text-[#9CA8B6]">VANNE 230V</div>
              <div className={`mt-0.5 text-base font-bold ${fsmState.valve ? 'text-sky-400' : 'text-[#9CA8B6]'}`}>
                {fsmState.valve ? 'OPEN' : 'CLOSED'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. IOT GREEN IT ENPHASE — Asservissement Surplus Solaire -> GPU Power Limit
 * ========================================================================== */
const EnphaseGpuSim: React.FC = () => {
  const { t } = useLanguage();
  const [solarW, setSolarW] = useState(1450);
  const [houseW, setHouseW] = useState(820);

  const surplusW = solarW - houseW;
  const gpuMaxW = 350;
  const gpuMinW = 100;
  const targetGpuW = surplusW <= 0 ? gpuMinW : Math.min(gpuMaxW, Math.max(gpuMinW, surplusW));
  const powerLimitPct = Math.round((targetGpuW / gpuMaxW) * 100);
  const gridDrawW = Math.max(0, houseW + targetGpuW - solarW);

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Sun size={16} className="text-copper" />
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
          {t(
            'Simulateur · API Solaire Enphase ↔ Power Limit GPU',
            'Interactive Demo · Enphase Solar API ↔ GPU Power Limit'
          )}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Production Photovoltaïque Enphase', 'Enphase Solar Production')}</span>
              <span className="tabular-nums font-bold text-copper">{solarW} W</span>
            </div>
            <input
              type="range"
              min={0}
              max={3000}
              step={50}
              value={solarW}
              onChange={(e) => setSolarW(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </div>
          <div>
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Consommation résiduelle foyer', 'Home Base Consumption')}</span>
              <span className="tabular-nums font-bold text-ink">{houseW} W</span>
            </div>
            <input
              type="range"
              min={200}
              max={2000}
              step={50}
              value={houseW}
              onChange={(e) => setHouseW(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 rounded-lg border border-stage-border bg-stage p-4 font-mono text-[#F4F3EE]">
          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">SURPLUS NET</div>
            <div className={`tabular-nums mt-1 text-lg font-bold ${surplusW > 0 ? 'text-[#34D399]' : 'text-rose-400'}`}>
              {surplusW > 0 ? `+${surplusW}` : surplusW} W
            </div>
          </div>
          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">GPU POWER LIMIT</div>
            <div className="tabular-nums mt-1 text-lg font-bold text-[#FBBF24]">{powerLimitPct} %</div>
            <div className="text-[10px] text-[#9CA8B6]">{targetGpuW} W</div>
          </div>
          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">SOUTIRAGE EDF</div>
            <div className={`tabular-nums mt-1 text-lg font-bold ${gridDrawW === 0 ? 'text-[#34D399]' : 'text-amber-300'}`}>
              {gridDrawW} W
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 7. THERMOMÈTRE DE BAIN — Chaîne Analogique Pure LM35DZ (Sans MCU)
 * ========================================================================== */
const Lm35AnalogSim: React.FC = () => {
  const { t } = useLanguage();
  const [tempC, setTempC] = useState(37.5);
  const vOutMv = Math.round(tempC * 10);
  const isCold = tempC < 36;
  const isHot = tempC > 39;
  const isIdeal = !isCold && !isHot;

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Thermometer size={16} className="text-pcb" />
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
          {t(
            'Simulateur · Chaîne Analogique LM35DZ (10 mV/°C, Sans Microcontrôleur)',
            'Interactive Demo · Analog LM35DZ Chain (10 mV/°C, MCU-Free)'
          )}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-2">
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-muted">{t("Température de l'eau du bain", 'Bath Water Temperature')}</span>
            <span className="tabular-nums font-bold text-ink">{tempC.toFixed(1)} °C</span>
          </div>
          <input
            type="range"
            min={25}
            max={45}
            step={0.5}
            value={tempC}
            onChange={(e) => setTempC(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
          <div className="mt-2 font-mono text-xs text-muted">
            V_LM35 = <span className="font-bold text-ink">{vOutMv} mV</span> ·{' '}
            {t('Seuils comparateurs : 360 mV / 390 mV', 'Comparator thresholds: 360 mV / 390 mV')}
          </div>
        </div>

        <div className="flex items-center justify-around rounded-lg border border-stage-border bg-stage p-4 font-mono text-xs">
          <div className="flex flex-col items-center gap-1.5">
            <span
              className={`h-6 w-6 rounded-full border transition-all ${
                isCold
                  ? 'border-sky-300 bg-sky-400 shadow-[0_0_16px_#38BDF8]'
                  : 'border-white/15 bg-white/5'
              }`}
            />
            <span className={isCold ? 'text-sky-300' : 'text-[#9CA8B6]'}>&lt; 36°C</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <span
              className={`h-6 w-6 rounded-full border transition-all ${
                isIdeal
                  ? 'border-emerald-300 bg-emerald-400 shadow-[0_0_16px_#34D399]'
                  : 'border-white/15 bg-white/5'
              }`}
            />
            <span className={isIdeal ? 'text-emerald-300' : 'text-[#9CA8B6]'}>36–39°C</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <span
              className={`h-6 w-6 rounded-full border transition-all ${
                isHot
                  ? 'border-rose-300 bg-rose-500 shadow-[0_0_16px_#F43F5E]'
                  : 'border-white/15 bg-white/5'
              }`}
            />
            <span className={isHot ? 'text-rose-400' : 'text-[#9CA8B6]'}>&gt; 39°C</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 8. ESP32 WI-FI CSI — Radar Passif Présence & Fréquence Respiratoire (FFT)
 * ========================================================================== */
const WifiCsiBreathingSim: React.FC = () => {
  const { t } = useLanguage();
  const [roomState, setRoomState] = useState<'empty' | 'static' | 'motion'>('static');
  const [bpm, setBpm] = useState(16);

  const freqHz = bpm / 60;
  const sigma = roomState === 'motion' ? 3.85 : roomState === 'static' ? 0.92 : 0.14;
  const inBand = freqHz >= 0.1 && freqHz <= 0.5;

  // Build SVG polyline points for the filtered respiration wave (20 s window)
  const wavePts = Array.from({ length: 81 }, (_, i) => {
    const x = 10 + (i / 80) * 300;
    const tSec = (i / 80) * 16;
    let yVal = 0;
    if (roomState === 'static') {
      yVal = Math.sin(2 * Math.PI * freqHz * tSec) * 28;
    } else if (roomState === 'motion') {
      yVal = Math.sin(2 * Math.PI * 1.15 * tSec) * 32 + Math.cos(2 * Math.PI * 0.4 * tSec) * 10;
    } else {
      yVal = Math.sin(i * 1.7) * 3.5;
    }
    const y = 46 - yVal;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  // Build FFT spectrum bars from 6 to 30 BPM
  const fftBins = Array.from({ length: 25 }, (_, i) => {
    const binBpm = 6 + i;
    const dist = Math.abs(binBpm - bpm);
    let amp = 0.08;
    if (roomState === 'static') {
      amp = 0.08 + Math.exp(-(dist * dist) / 3.2) * 0.92;
    } else if (roomState === 'motion') {
      amp = 0.25 + ((i * 7) % 5) * 0.12;
    } else {
      amp = 0.06 + ((i * 3) % 4) * 0.025;
    }
    return { binBpm, amp };
  });

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Radio size={16} className="text-pcb" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
            {t(
              'Simulateur · Radar Wi-Fi CSI (Butterworth 0,1–0,5 Hz & FFT)',
              'Interactive Demo · Wi-Fi CSI Radar (0.1–0.5 Hz Butterworth & FFT)'
            )}
          </span>
        </div>
        <div className="flex rounded-md border border-hairline bg-paper p-0.5 font-mono text-[11px]">
          {(
            [
              ['empty', t('Pièce vide', 'Empty')],
              ['static', t('Présence immobile', 'Static Presence')],
              ['motion', t('Mouvement', 'Motion')],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setRoomState(key)}
              className={`rounded px-2.5 py-1 transition-colors ${
                roomState === key ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-hairline bg-paper p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="text-muted">
                {t('Fréquence respiratoire simulée (6–30 BPM)', 'Simulated breathing rate (6–30 BPM)')}
              </span>
              <span className="tabular-nums font-bold text-ink">
                {bpm} BPM ({freqHz.toFixed(2)} Hz)
              </span>
            </div>
            <input
              type="range"
              min={8}
              max={28}
              value={bpm}
              disabled={roomState !== 'static'}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-full accent-emerald-600 disabled:opacity-40"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
              <span>8 BPM (0,13 Hz)</span>
              <span>16 BPM (Repos)</span>
              <span>28 BPM (0,47 Hz)</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-xs">
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('Écart-type σ CSI', 'CSI Std Dev σ')}</div>
              <div className="mt-1 tabular-nums text-sm font-bold text-ink">{sigma.toFixed(2)}</div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('Sous-porteuses', 'Subcarriers')}</div>
              <div className="mt-1 tabular-nums text-sm font-bold text-pcb">64 · 2,4 GHz</div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('Filtre', 'Bandpass')}</div>
              <div className="mt-1 tabular-nums text-sm font-bold text-copper">
                {inBand ? '0,1–0,5 Hz' : 'Hors bande'}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-stage-border bg-stage p-4 font-mono text-xs text-[#F4F3EE]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[11px] uppercase tracking-wider text-[#9CA8B6]">
              {t('Bannière DSP Temps Réel', 'Live DSP Status Banner')}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                roomState === 'motion'
                  ? 'bg-rose-500/20 text-rose-400'
                  : roomState === 'static'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-sky-500/20 text-sky-300'
              }`}
            >
              {roomState === 'motion'
                ? t('MOUVEMENT / PASSAGE', 'MOTION DETECTED')
                : roomState === 'static'
                  ? t(`PRÉSENCE · ${bpm} BPM`, `PRESENCE · ${bpm} BPM`)
                  : t('PIÈCE VIDE', 'ROOM EMPTY')}
            </span>
          </div>

          <svg viewBox="0 0 320 92" className="h-20 w-full rounded bg-[#0A0F18]">
            <line x1="10" y1="46" x2="310" y2="46" stroke="#1E293B" strokeDasharray="3 3" />
            <polyline
              fill="none"
              stroke={roomState === 'motion' ? '#F43F5E' : roomState === 'static' ? '#10B981' : '#38BDF8'}
              strokeWidth="2.2"
              points={wavePts}
            />
          </svg>

          <div className="flex h-12 items-end gap-1 rounded bg-[#0A0F18] px-2 py-1.5">
            {fftBins.map((b) => (
              <div
                key={b.binBpm}
                className={`flex-1 rounded-t transition-all ${
                  roomState === 'static' && Math.abs(b.binBpm - bpm) <= 1
                    ? 'bg-emerald-400'
                    : 'bg-amber-500/45'
                }`}
                style={{ height: `${Math.max(8, Math.round(b.amp * 100))}%` }}
                title={`${b.binBpm} BPM`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProjectSimulator: React.FC<ProjectSimulatorProps> = ({ kind }) => {
  switch (kind) {
    case 'tokyo-photomos':
      return <TokyoPhotoMosSim />;
    case 'ptut-brasures':
      return <PtutBrasuresSim />;
    case 'hb9cv-polar':
      return <Hb9cvPolarSim />;
    case 'graves-waterfall':
      return <GravesCivSim />;
    case 'wifi-csi-breathing':
      return <WifiCsiBreathingSim />;
    case 'aquastat-filter':
      return <AquaStatSim />;
    case 'enphase-gpu':
      return <EnphaseGpuSim />;
    case 'lm35-analog':
      return <Lm35AnalogSim />;
    default:
      return null;
  }
};
