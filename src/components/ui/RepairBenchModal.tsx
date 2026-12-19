import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame, Wrench, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { benchRepairs, benchRepairsSummary } from '../../content/repairs';

interface RepairBenchModalProps {
  onClose: () => void;
  closeLabel?: { fr: string; en: string };
}

export const RepairBenchModal: React.FC<RepairBenchModalProps> = ({
  onClose,
  closeLabel = { fr: 'Retour à l’atelier', en: 'Back to workshop' },
}) => {
  const { t, pick } = useLanguage();

  const allPhotos = benchRepairs.flatMap((r) => r.photos ?? []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-900/15 bg-[#FAF9F5] p-6 text-slate-900 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-900/8 hover:text-slate-900"
          aria-label={t('Fermer', 'Close')}
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700">
          <Flame size={14} />
          {pick(benchRepairsSummary.eyebrow)}
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
          {pick(benchRepairsSummary.title)}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {pick(benchRepairsSummary.intro)}
        </p>

        {/* Metrics strip */}
        <div className="mt-4 grid grid-cols-2 gap-2 font-mono sm:grid-cols-4">
          {benchRepairsSummary.metrics.map((m, i) => (
            <div key={i} className="rounded-xl border border-slate-900/10 bg-white px-3 py-2.5 shadow-sm">
              <div className="text-xs font-bold text-amber-700">{m.value}</div>
              <div className="mt-0.5 text-[10px] leading-tight text-slate-500">{pick(m.label)}</div>
            </div>
          ))}
        </div>

        {/* Consolidated Repairs List (SPI 1.8V ESP32 grouped cleanly among all repairs) */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <Wrench size={12} className="text-amber-700" />
            {t(
              `Interventions & outils documentés (${benchRepairs.length})`,
              `Documented Repairs & Bench Jigs (${benchRepairs.length})`
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {benchRepairs.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-900/10 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="inline-block rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                      {pick(item.category)}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-bold leading-snug text-slate-900">
                    {pick(item.title)}
                  </h3>
                  <div className="mt-0.5 font-mono text-[10.5px] text-slate-500">{item.device}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{pick(item.fix)}</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-900/5 pt-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Proofs Strip */}
        <div className="mt-5">
          <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {t('Preuves paillasse & validations', 'Bench Photos & Post-Repair Checks')}
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {allPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-xl border border-slate-900/10 bg-white shadow-sm"
              >
                <img
                  src={photo.src}
                  alt={pick(photo.caption)}
                  loading="lazy"
                  className="h-28 w-full bg-slate-100 object-cover"
                />
                <figcaption className="p-2 text-[10.5px] leading-snug text-slate-600">
                  {pick(photo.caption)}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4 font-mono text-xs">
          <Link
            to="/projets/flipper-addams-family"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-700"
          >
            {t('Voir aussi : Flipper Bally 1992 (WPC)', 'See also: 1992 Bally Pinball (WPC)')}
            <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-900 px-3.5 py-2 text-white transition-colors hover:bg-slate-700"
          >
            {pick(closeLabel)}
          </button>
        </div>
      </div>
    </div>
  );
};
