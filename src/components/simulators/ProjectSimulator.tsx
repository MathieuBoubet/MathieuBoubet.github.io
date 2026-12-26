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
  const { t, num } = useLanguage();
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
              'Simulateur · Pourquoi un relais protège la carte',
              'Interactive demo · Why a relay protects the board'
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
            {t('Carte V1, sans relais', 'Board V1, no relay')}
          </button>
          <button
            type="button"
            onClick={() => setVersion('v31')}
            className={`rounded px-2.5 py-1 transition-colors ${
              version === 'v31' ? 'bg-pcb text-on-accent' : 'text-muted hover:text-ink'
            }`}
          >
            {t('Carte V3.1, avec relais', 'Board V3.1, with relay')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-hairline bg-paper p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-ink">
                {t('Mise sous tension dans le mauvais ordre', 'Powering up in the wrong order')}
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
                  ? t('Défaut en cours (+12 V trop tôt)', 'Fault active (+12 V too early)')
                  : t('Provoquer le défaut', 'Trigger the fault')}
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {t(
                'Une erreur d’ordre à la mise sous tension a détruit un multiplexeur TMUX6209PWR sur la V1. Sur la V3.1, un relais AQY212EH coupe l’entrée. Essayez les deux.',
                'A power-up in the wrong order destroyed a TMUX6209PWR multiplexer on V1. On V3.1, an AQY212EH relay cuts the input. Try both.'
              )}
            </p>
          </div>

          <div className="rounded-lg border border-hairline bg-paper p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="text-muted">
                {t('Temps passé en solution saline', 'Time spent in saline')}
              </span>
              <span className="tabular-nums font-bold text-ink">{immersionMin} min</span>
            </div>
            <input
              aria-label={t('Temps passé en solution saline', 'Time spent in saline')}
              type="range"
              min={0}
              max={30}
              value={immersionMin}
              onChange={(e) => setImmersionMin(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
              <span>0 min (1 MΩ)</span>
              <span>15 min (850 kΩ)</span>
              <span>30 min (700 kΩ)</span>
            </div>
          </div>
        </div>

        {/* Live Telemetry Status */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-stage-border bg-stage p-4 text-[#F4F3EE]">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA8B6]">
              {t('État du multiplexeur', 'Multiplexer state')}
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
                ? t('DÉTRUIT', 'DESTROYED')
                : photomosTripped
                  ? t('PROTÉGÉ', 'PROTECTED')
                  : t('NORMAL', 'NORMAL')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="rounded bg-white/5 p-3">
              <div className="text-[10px] text-[#9CA8B6]">{t('IMPÉDANCE', 'IMPEDANCE')}</div>
              <div className="tabular-nums mt-0.5 text-lg font-bold text-[#34D399]">
                {muxDamaged ? t('Court-circuit', 'Short circuit') : `${impedanceKOhm} kΩ`}
              </div>
              <div className="text-[10px] text-[#9CA8B6]">
                {t('Baisse en solution saline', 'Drop in saline')}
              </div>
            </div>
            <div className="rounded bg-white/5 p-3">
              <div className="text-[10px] text-[#9CA8B6]">{t('RELAIS AQY212EH', 'AQY212EH RELAY')}</div>
              <div className="mt-0.5 text-lg font-bold text-[#FBBF24]">
                {version === 'v1'
                  ? t('ABSENT', 'NONE')
                  : photomosTripped
                    ? t('OUVERT (∞ Ω)', 'OPEN (∞ Ω)')
                    : `ON · ${num('0.8')} Ω`}
              </div>
              <div className="text-[10px] text-[#9CA8B6]">{t('Coupure de 0,4 s entre deux voies', '0.4 s off between channels')}</div>
            </div>
          </div>

          <p className="font-mono text-[11px] leading-relaxed text-[#B2B7BF]">
            {muxDamaged
              ? t(
                  'Sans relais, le courant traverse la puce TMUX6209PWR et la détruit.',
                  'Without the relay, current flows through the TMUX6209PWR chip and destroys it.'
                )
              : photomosTripped
                ? t(
                    'Le relais reste ouvert : la surtension n’atteint pas la puce. Une fois fermé, il ne déforme pas la mesure.',
                    'The relay stays open, so the overvoltage never reaches the chip. Once closed, it does not distort the measurement.'
                  )
                : t(
                    `Après ${immersionMin} min en solution saline, l’impédance vaut environ ${impedanceKOhm} kΩ. Repère : les mesures faites à l’Agilent 4294A.`,
                    `After ${immersionMin} min in saline, impedance is about ${impedanceKOhm} kΩ. Reference: the measurements made on the Agilent 4294A.`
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
  const { t, num } = useLanguage();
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
              'Simulateur · Choisir le bon réglage de mesure',
              'Interactive demo · Choosing the right measurement setting'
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
            {t('Réglage d’origine (1 612 Hz / 2 kΩ)', 'Original setting (1,612 Hz / 2 kΩ)')}
          </button>
          <button
            type="button"
            onClick={() => setConfig('optimal')}
            className={`rounded px-2.5 py-1 transition-colors ${
              config === 'optimal' ? 'bg-pcb text-on-accent' : 'text-muted hover:text-ink'
            }`}
          >
            {t('Réglage retenu (75 Hz / 22 kΩ)', 'Chosen setting (75 Hz / 22 kΩ)')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="rounded-lg border border-hairline bg-paper p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="text-muted">
                {t('Condensateurs fissurés (sur 15)', 'Cracked capacitors (out of 15)')}
              </span>
              <span className="tabular-nums font-bold text-ink">{crackedCaps} / 15</span>
            </div>
            <input
              aria-label={t('Condensateurs fissurés (sur 15)', 'Cracked capacitors (out of 15)')}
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
              'On mesure un rapport, V_R / V_bus : si la tension du bus baisse, les deux baissent ensemble et le rapport ne bouge pas. Vérifié sur 100 000 cartes simulées.',
              'We measure a ratio, V_R / V_bus: if the bus voltage drops, both drop together and the ratio stays put. Checked on 100,000 simulated boards.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-lg border border-stage-border bg-stage p-4 font-mono text-[#F4F3EE] md:col-span-7">
          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">{t('TENSION DU BUS', 'BUS VOLTAGE')}</div>
            <div
              className={`tabular-nums mt-1 text-xl font-bold ${
                Number(vBusPct) < 60 ? 'text-rose-400' : 'text-[#34D399]'
              }`}
            >
              {num(vBusPct)} %
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              {Number(vBusPct) < 60 ? t('La tension s’effondre', 'Voltage collapses') : t('Tension stable', 'Stable voltage')}
            </div>
          </div>

          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">{t('COURANT DU GÉNÉRATEUR', 'GENERATOR CURRENT')}</div>
            <div
              className={`tabular-nums mt-1 text-xl font-bold ${
                overloaded ? 'text-rose-400' : 'text-[#34D399]'
              }`}
            >
              {num(iGbfMa)} mA
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              {overloaded ? t('Générateur surchargé', 'Generator overloaded') : t('Marge > 5×', '>5× margin')}
            </div>
          </div>

          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">{t('RAPPORT V_R / V_BUS', 'RATIO V_R / V_BUS')}</div>
            <div className="tabular-nums mt-1 text-xl font-bold text-[#FBBF24]">
              {num(ratiometricH)} %
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              V_R = {num(vMeasured)} V · {activeCaps}×{num('4.7')} nF
            </div>
          </div>

          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">{t('GÊNE ENTRE VOIES', 'CHANNEL CROSSTALK')}</div>
            <div className="tabular-nums mt-1 text-xl font-bold text-[#34D399]">
              {num(config === 'optimal' ? '0.000' : '~9.4')} %
            </div>
            <div className="text-[10px] text-[#9CA8B6]">
              {config === 'optimal' ? t('Simulé, après calibration', 'Simulated, after calibration') : t('Couplage fort', 'High coupling')}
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
  const { t, num } = useLanguage();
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
              'Simulateur · Tournez l’antenne pour trouver la balise (143,8 MHz)',
              'Interactive demo · Turn the antenna to find the beacon (143.8 MHz)'
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSweeping((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1 font-mono text-xs text-ink hover:border-pcb/60"
        >
          {sweeping ? <Pause size={12} /> : <Play size={12} />}
          {sweeping ? t('Arrêter la rotation', 'Stop turning') : t('Lancer la rotation', 'Start turning')}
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
              <span className="text-muted">{t('Direction de l’émetteur (144 MHz)', 'Transmitter direction (144 MHz)')}</span>
              <span className="tabular-nums font-bold text-copper">{targetDeg}°</span>
            </div>
            <input
              aria-label={t('Direction de l’émetteur (144 MHz)', 'Transmitter direction (144 MHz)')}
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
              <span className="text-muted">{t('Direction de l’antenne', 'Antenna direction')}</span>
              <span className="tabular-nums font-bold text-pcb">{antennaDeg}°</span>
            </div>
            <input
              aria-label={t('Direction de l’antenne', 'Antenna direction')}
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
              <div className="text-[10px] text-muted">{t('NIVEAU REÇU', 'RECEIVED LEVEL')}</div>
              <div className="tabular-nums mt-0.5 text-base font-bold text-pcb">
                {num(Number(gainDb) >= 0 ? `+${gainDb}` : gainDb)} dBi
              </div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('RÉSONANCE', 'RESONANCE')}</div>
              <div className="tabular-nums mt-0.5 text-base font-bold text-ink">{t('143,8 MHz', '143.8 MHz')}</div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('BALISE', 'BEACON')}</div>
              <div
                className={`mt-0.5 text-sm font-bold ${
                  locked ? 'text-pcb' : 'text-muted'
                }`}
              >
                {locked ? t('TROUVÉ (±12°)', 'FOUND (±12°)') : `Δ ${bearingError}°`}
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
  const { t, num } = useLanguage();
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
              'Simulateur · Ce que le programme envoie à l’IC-705',
              'Interactive demo · What the program sends to the IC-705'
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setFreqKhz(143050)}
          className="rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] text-pcb hover:border-pcb"
        >
          {t('GRAVES 143,050 MHz', 'GRAVES 143.050 MHz')}
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-muted">{t('Fréquence (143–146 MHz)', 'Frequency (143–146 MHz)')}</span>
            <span className="tabular-nums font-bold text-ink">{num((freqKhz / 1000).toFixed(3))} MHz</span>
          </div>
          <input
            aria-label={t('Fréquence (143–146 MHz)', 'Frequency (143–146 MHz)')}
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
            {t('Trame envoyée à la radio (fréquence codée sur 5 octets)', 'Frame sent to the radio (frequency coded on 5 bytes)')}
          </div>
          <div className="mt-2 overflow-x-auto rounded bg-black/40 p-3 text-sm tracking-widest text-[#34D399]">
            {civFrame}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-[#9CA8B6]">
            <span className="rounded bg-white/5 px-2 py-1">FE FE : {t('début', 'start')}</span>
            <span className="rounded bg-white/5 px-2 py-1">A4 : IC-705</span>
            <span className="rounded bg-white/5 px-2 py-1">E0 : {t('le PC', 'the PC')}</span>
            <span className="rounded bg-white/5 px-2 py-1">05 : {t('régler la fréquence', 'set frequency')}</span>
            <span className="rounded bg-white/5 px-2 py-1 text-[#FBBF24]">
              {bcdBytes.join(' ')} : BCD LE
            </span>
            <span className="rounded bg-white/5 px-2 py-1">FD : {t('fin', 'end')}</span>
          </div>
          {onGraves && (
            <div className="mt-3 rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              {t(
                '✓ Accordé sur le radar français GRAVES (143,050 MHz) : la radio est prête à écouter les échos sur les météores.',
                '✓ Tuned to the French GRAVES radar (143.050 MHz): the radio is ready to listen for meteor echoes.'
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. AQUASTAT ESP32 — Médiane sur 3 mesures & contrôle de montée
 * ========================================================================== */
const AquaStatSim: React.FC = () => {
  const { t, num } = useLanguage();
  const [level, setLevel] = useState(24);
  const [glitch, setGlitch] = useState(false);
  const [supplyClosed, setSupplyClosed] = useState(false);

  // Mêmes règles que le firmware : médiane des 3 dernières mesures, seuils 30 % / 85 %, critique 15 %
  const readings = [level, glitch ? 4 : level, level];
  const median = [...readings].sort((x, y) => x - y)[1];
  const mean = readings.reduce((sum, r) => sum + r, 0) / readings.length;
  const loopMa = 3.85 + (level / 100) * 7.34;

  let state: { label: string; color: string; valve: boolean };
  if (median < 15) {
    state = {
      label: t(
        'Niveau critique : pompe et vanne coupées après 30 min',
        'Critical level: pump and valve cut after 30 min'
      ),
      color: 'text-rose-400',
      valve: false,
    };
  } else if (median < 30 && supplyClosed) {
    state = {
      label: t(
        'L’eau ne monte pas de 2 cm en 15 min : vanne bloquée 1 h',
        'Water did not rise 2 cm in 15 min: valve locked for 1 h'
      ),
      color: 'text-[#FBBF24]',
      valve: false,
    };
  } else if (median < 30) {
    state = {
      label: t('Sous 30 % : remplissage jusqu’à 85 %', 'Below 30%: filling up to 85%'),
      color: 'text-sky-400',
      valve: true,
    };
  } else {
    state = {
      label: t('Niveau correct : vanne fermée', 'Level fine: valve closed'),
      color: 'text-[#34D399]',
      valve: false,
    };
  }

  const toggles = [
    {
      on: glitch,
      flip: () => setGlitch((p) => !p),
      label: t('Mesure aberrante à 4 %', 'Bad reading at 4%'),
    },
    {
      on: supplyClosed,
      flip: () => setSupplyClosed((p) => !p),
      label: t('Arrivée d’eau fermée', 'Water supply closed'),
    },
  ];
  const cells = [
    { label: t('SONDE', 'PROBE'), value: `${num(loopMa.toFixed(1))} mA`, color: 'text-[#F4F3EE]' },
    { label: t('MÉDIANE', 'MEDIAN'), value: `${median} %`, color: 'text-[#34D399]' },
    { label: t('MOYENNE', 'MEAN'), value: `${mean.toFixed(0)} %`, color: 'text-[#9CA8B6]' },
    {
      label: t('VANNE', 'VALVE'),
      value: state.valve ? t('Ouverte', 'Open') : t('Fermée', 'Closed'),
      color: state.valve ? 'text-sky-400' : 'text-[#9CA8B6]',
    },
  ];

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Waves size={16} className="text-pcb" />
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
          {t('Simulateur · Décision de remplissage', 'Interactive demo · Filling decision')}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Niveau du bac', 'Tank level')}</span>
              <span className="tabular-nums font-bold text-ink">{level} %</span>
            </span>
            <input
              type="range"
              min={5}
              max={95}
              value={level}
              onChange={(e) => setLevel(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {toggles.map(({ on, flip, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={flip}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  on
                    ? 'border-copper bg-copper/10 text-copper'
                    : 'border-hairline bg-paper text-ink hover:border-copper/60'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-stage-border bg-stage p-4 font-mono text-[#F4F3EE]">
          <div className={`text-xs font-semibold ${state.color}`}>{state.label}</div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {cells.map(({ label, value, color }) => (
              <div key={label} className="rounded bg-white/5 p-2.5">
                <div className="text-[10px] text-[#9CA8B6]">{label}</div>
                <div className={`tabular-nums mt-0.5 text-sm font-bold ${color}`}>{value}</div>
              </div>
            ))}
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
            'Simulateur · Le soleil règle la carte graphique',
            'Interactive demo · The sun sets the graphics card'
          )}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-muted">{t('Production des panneaux', 'Solar panel output')}</span>
              <span className="tabular-nums font-bold text-copper">{solarW} W</span>
            </div>
            <input
              aria-label={t('Production des panneaux', 'Solar panel output')}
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
              <span className="text-muted">{t('Consommation de la maison', 'Household consumption')}</span>
              <span className="tabular-nums font-bold text-ink">{houseW} W</span>
            </div>
            <input
              aria-label={t('Consommation de la maison', 'Household consumption')}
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
            <div className="text-[10px] text-[#9CA8B6]">{t('SURPLUS', 'SURPLUS')}</div>
            <div className={`tabular-nums mt-1 text-lg font-bold ${surplusW > 0 ? 'text-[#34D399]' : 'text-rose-400'}`}>
              {surplusW > 0 ? `+${surplusW}` : surplusW} W
            </div>
          </div>
          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">{t('PUISSANCE DU GPU', 'GPU POWER')}</div>
            <div className="tabular-nums mt-1 text-lg font-bold text-[#FBBF24]">{powerLimitPct} %</div>
            <div className="text-[10px] text-[#9CA8B6]">{targetGpuW} W</div>
          </div>
          <div className="rounded bg-white/5 p-3">
            <div className="text-[10px] text-[#9CA8B6]">{t('PRIS AU RÉSEAU', 'TAKEN FROM GRID')}</div>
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
  const { t, num } = useLanguage();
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
            'Simulateur · Du capteur à la LED (10 mV par degré)',
            'Interactive demo · From sensor to LED (10 mV per degree)'
          )}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-2">
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-muted">{t('Température du bain', 'Bath temperature')}</span>
            <span className="tabular-nums font-bold text-ink">{num(tempC.toFixed(1))} °C</span>
          </div>
          <input
            aria-label={t('Température du bain', 'Bath temperature')}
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
            {t('Seuils : 360 mV et 390 mV', 'Thresholds: 360 mV and 390 mV')}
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
  const { t, num } = useLanguage();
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
              'Simulateur · Détecter une respiration par Wi-Fi',
              'Interactive demo · Detecting breathing with Wi-Fi'
            )}
          </span>
        </div>
        <div className="flex rounded-md border border-hairline bg-paper p-0.5 font-mono text-[11px]">
          {(
            [
              ['empty', t('Pièce vide', 'Empty')],
              ['static', t('Présence immobile', 'Still presence')],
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
                {t('Respirations par minute (simulées)', 'Breaths per minute (simulated)')}
              </span>
              <span className="tabular-nums font-bold text-ink">
                {bpm} / min ({t(freqHz.toFixed(2).replace('.', ','), freqHz.toFixed(2))} Hz)
              </span>
            </div>
            <input
              aria-label={t('Respirations par minute (simulées)', 'Breaths per minute (simulated)')}
              type="range"
              min={8}
              max={28}
              value={bpm}
              disabled={roomState !== 'static'}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-full accent-emerald-600 disabled:opacity-40"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
              <span>{t('8 (0,13 Hz)', '8 (0.13 Hz)')}</span>
              <span>{t('16 (au repos)', '16 (at rest)')}</span>
              <span>{t('28 (0,47 Hz)', '28 (0.47 Hz)')}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-xs">
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('Variation du signal (σ)', 'Signal variation (σ)')}</div>
              <div className="mt-1 tabular-nums text-sm font-bold text-ink">{num(sigma.toFixed(2))}</div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('Fréquences', 'Frequencies')}</div>
              <div className="mt-1 tabular-nums text-sm font-bold text-pcb">{t('64 · 2,4 GHz', '64 · 2.4 GHz')}</div>
            </div>
            <div className="rounded-lg border border-hairline bg-paper p-3">
              <div className="text-[10px] text-muted">{t('Filtre', 'Bandpass')}</div>
              <div className="mt-1 tabular-nums text-sm font-bold text-copper">
                {inBand ? t('0,1–0,5 Hz', '0.1–0.5 Hz') : t('Hors bande', 'Out of band')}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-stage-border bg-stage p-4 font-mono text-xs text-[#F4F3EE]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[11px] uppercase tracking-wider text-[#9CA8B6]">
              {t('Ce que le programme affiche', 'What the program shows')}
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
                ? t('MOUVEMENT', 'MOTION')
                : roomState === 'static'
                  ? t(`PRÉSENCE · ${bpm} PAR MIN`, `PRESENCE · ${bpm} PER MIN`)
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
                title={`${b.binBpm} / min`}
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
