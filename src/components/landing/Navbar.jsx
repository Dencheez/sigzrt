export default function Navbar({ onOpenCheckout }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0E10]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#" className="text-lg font-black tracking-wider text-white uppercase">
          СЫГРАЕМ <span className="text-[#FF5500]">ЗАВТРА</span>
        </a>

        <nav className="hidden items-center gap-6 text-xs font-semibold tracking-widest text-neutral-300 uppercase md:flex">
          <a href="#tracks" className="transition hover:text-white">Треки</a>
          <a href="#tickets" className="transition hover:text-white">Билет</a>
          <a href="#countdown" className="transition hover:text-white">Отсчет</a>
        </nav>

     
        <div className=" flex items-center gap-2">
             <button
          onClick={onOpenCheckout}
          className="cursor-pointer rounded bg-[#00E676] px-4 py-2 text-xs font-extrabold tracking-wider text-[#0D0E10] uppercase transition hover:bg-[#33eb91]"
        >
          Купить билет
        </button>
        <div className="flex items-center gap-2">
        <button className="cursor-pointer rounded bg-[#FF5500] px-2 py-2 text-xs font-extrabold tracking-wider text-[#0D0E10] uppercase transition hover:bg-[#ff7a33]">
          <a href="" className="">
          <img src="/images/tiktok.svg" alt=""  className="h-4 w-4"/>
          </a>
        </button>
        <button className="cursor-pointer rounded bg-[#FF5500] px-2 py-2 text-xs font-extrabold tracking-wider uppercase transition hover:bg-[#ff7a33]">
<a href="" className="">
          <img src="/images/instagram.svg" alt="" className="h-4 w-4" />
          </a>
        </button>
        </div>
        </div>
      </div>
    </header>
  );
}
