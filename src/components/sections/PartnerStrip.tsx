const PARTNERS = [
  ['bri.png', 'BRI'], ['man.png', 'MAN'], ['pemkab.png', 'Pemkab Sukoharjo'],
  ['sma1bulu.png', 'SMA Negeri 1 Bulu'], ['sma3skh.png', 'SMA Negeri 3 Sukoharjo'],
  ['smansa.png', 'SMAN 1 Sukoharjo'], ['smkmuh1skh.png', 'SMK Muhammadiyah 1 Sukoharjo'],
  ['udb.png', 'Universitas Duta Bangsa'], ['ugm.png', 'Universitas Gadjah Mada'],
  ['ui.png', 'Universitas Indonesia'], ['ums.png', 'Universitas Muhammadiyah Surakarta'],
  ['unnes.png', 'Universitas Negeri Semarang'], ['uns.png', 'Universitas Sebelas Maret'],
];

export function PartnerStrip() {
  return (
    <section aria-label="Komunitas dan partner Digidreams" className="border-y border-[#E5E3DC] bg-white py-10">
      <div className="mx-auto max-w-[1160px] px-5">
        <p className="text-center text-xs uppercase tracking-[0.08em] text-stone-500">
          Dipercaya mahasiswa, freelancer, &amp; komunitas Solo Raya
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-6">
          {PARTNERS.map(([image, name]) => (
            <li key={image} className="flex h-10 items-center justify-center">
              <img
                src={`/images/partners/${image}`}
                alt={name}
                loading="lazy"
                className="h-9 max-w-full object-contain grayscale opacity-80 transition duration-200 hover:grayscale-0 hover:opacity-100 sm:h-10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}