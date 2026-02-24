import { useState } from "react";

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  function handleNavToggle() {
    setIsNavOpen(!isNavOpen);
  }

  return (
    <header className="flex items-center justify-between p-5 bg-orange-50 fixed top-0 left-0 right-0 z-50">
      <div className="flex flex-row">
        <a href="#" className="flex items-center gap-2">
          {""}
          <img
            src="../../public/assets/palestra.png"
            className="ml-1 w-5 rounded-full"
          />
          <h1 className="font-bold text-2xl text-yellow-800">
            Monica Gouveia{" "}
          </h1>
        </a>
      </div>

      <nav className="hidden lg:flex gap-8">
        <a
          href="#home"
          className="text-yellow-700 hover:text-yellow-800 font-bold"
        >
          Início
        </a>
        <a
          href="#about"
          className="text-yellow-700 hover:text-yellow-800 font-bold"
        >
          Sobre
        </a>
        <a
          href="#contact"
          className="text-yellow-700 hover:text-yellow-800 font-bold"
        >
          Entre em contato
        </a>
      </nav>

      <div className="lg:hidden">
        <label className="flex flex-col gap-1 w-6 cursor-pointer">
          <input
            onClick={handleNavToggle}
            className="peer hidden"
            type="checkbox"
            checked={isNavOpen}
            onChange={handleNavToggle}
          />

          <div className="rounded h-[3px] w-full bg-yellow-700 duration-300 peer-checked:rotate-45 peer-checked:translate-y-[9px] origin-center" />
          <div className="rounded h-[3px] w-full bg-yellow-700 duration-300 peer-checked:opacity-0" />
          <div className="rounded h-[3px] w-full bg-yellow-700 duration-300 peer-checked:-rotate-45 peer-checked:-translate-y-[9x] origin-center" />
        </label>
      </div>

      {isNavOpen && (
        <div className="absolute top-16 left-0 w-full bg-black/30 shadow-md py-5 px-6 flex flex-col gap-4 lg:hidden z-20">
          <a
            href="#home"
            className="text-yellow-700 font-bold hover:text-teal-700 transition"
          >
            Início
          </a>
          <a
            href="#about"
            className="text-yellow-700 font-bold hover:text-teal-700 transition"
          >
            Sobre
          </a>
          <a
            href="#projects"
            className="text-yellow-700 font-bold hover:text-teal-700 transition"
          >
            Entre em contato
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
