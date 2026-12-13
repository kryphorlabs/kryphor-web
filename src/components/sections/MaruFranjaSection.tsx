/**
 * Franja de Maru en el inicio: rompe a propósito con el estilo sobrio del sitio
 * para que se note que Maru es otra cosa (un juego) y lleve a su propia casa, /maru.
 */
const FICHAS = [
  { id: "stop", nombre: "Stop Maru", color: "#FFE4D6" },
  { id: "sopa", nombre: "Sopa de letras", color: "#F1E6FB" },
  { id: "sudoku", nombre: "Sudoku", color: "#FDF3D6" },
  { id: "botellas", nombre: "Botellas de colores", color: "#DFF4F7" },
  { id: "flores", nombre: "Flores mágicas", color: "#E3F4DA" },
  { id: "ajedrez", nombre: "Ajedrez", color: "#EFE3D0" },
];

export default function MaruFranjaSection() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="kl-container">
        <a
          href="/maru"
          className="group block mx-auto max-w-6xl rounded-[2rem] overflow-hidden text-white transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
          style={{ background: "radial-gradient(80% 90% at 100% 0%, #E8457A 0%, transparent 60%), #C8174F" }}
        >
          <div className="grid lg:grid-cols-[1fr_1.05fr] gap-10 items-center p-8 sm:p-12">
            <div>
              <p className="flex items-center gap-3 mb-5 font-poppins font-bold text-2xl">
                <svg viewBox="0 0 100 90" aria-hidden className="w-9 h-auto">
                  <polygon points="20,8 80,8 98,32 50,88 2,32" fill="#FF8FB1" />
                  <polygon points="2,32 98,32 50,88" fill="#FFFFFF" opacity="0.9" />
                </svg>
                Maru
              </p>
              <h2 className="font-poppins font-bold mb-4" style={{ fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.05 }}>
                Un ratito para la mente, solo o en familia
              </h2>
              <p className="font-inter text-[17px] text-white/85 mb-7 max-w-[34em]" style={{ lineHeight: 1.6 }}>
                19 juegos tranquilos en 13 idiomas. Creen una sala, jueguen el mismo tablero desde cada celular y miren el podio en el televisor.
              </p>
              <span className="inline-flex items-center rounded-full px-6 py-3 font-inter font-bold text-[16px]" style={{ background: "#3E0A1F" }}>
                Conocer Maru
              </span>
            </div>

            <ul className="grid grid-cols-3 gap-3" aria-label="Algunos juegos de Maru">
              {FICHAS.map((f) => (
                <li key={f.id} className="aspect-square rounded-[1.25rem] flex flex-col items-center justify-center gap-2 p-2 text-center"
                  style={{ background: f.color, color: "#2B1E16", boxShadow: "0 6px 0 rgba(62,10,31,0.25)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/maru/juegos/${f.id}.webp`} alt="" width={56} height={56} className="w-[42%] h-auto" />
                  <span className="font-inter font-semibold text-[13px] leading-tight">{f.nombre}</span>
                </li>
              ))}
            </ul>
          </div>
        </a>
      </div>
    </section>
  );
}
