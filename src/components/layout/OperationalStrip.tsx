import { SITE_CONFIG } from '../../data/siteConfig';

export function OperationalStrip() {
  const { banner } = SITE_CONFIG.operational;

  return (
    <div className="bg-[#111111] px-4 py-2 text-center text-xs leading-5 text-[#FAF9F6]">
      {banner.mode === 'renovation' ? (
        <span>
          Estimasi buka Senin, 21 Desember 2026
          <span aria-hidden="true" className="mx-2 text-white/35">·</span>
          <a className="underline underline-offset-2 hover:text-white" href={banner.renovationWaUrl} target="_blank" rel="noopener noreferrer">
            Info via WA →
          </a>
        </span>
      ) : (
        <span>Buka Setiap Hari 09:00 – 02:00 WIB · Jl. Jend. Sudirman No. 199 Sukoharjo (Depan Menara Wijaya)</span>
      )}
    </div>
  );
}