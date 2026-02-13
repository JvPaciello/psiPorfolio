const HeroSection = () => {
  return (
    <div
      id="home"
      className="min-h-screen bg-orange-50 flex flex-col items-left justify-center overflow-hidden text-left p-10 pt-0 pb-12"
    >
      <div className="container mx-auto flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12 w-full">
        <div className="w-100 md:w-2/3 lg:w-1/3 flex justify-center lg:justify-end">
          <img src="../../public/assets/palestra.png" alt="" />
        </div>
        <div className="w-full lg:w-1/2 text-center lg:text-left order-2 lg:order-1 mt-6 lg:mt-0 text-blue-700">
          <p className="text-gray-600 text-sm sm:text-base md:text-lg">
            Olá! Me chamo
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-600 mt-1">
            Mônica Gouveia
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7x1 font-extrabold text-yellow-700 mt-1 leading-tight">
            Psicóloga
          </h2>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-2 sm:mt-3">
            Terapia focada na emoção - Tfe
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start items-center gap-3 sm:gap-4">
            <a
              href="/assets/paciello-curriculum-vitae.pdf"
              download="/assets/paciello-curriculum-vitae.pdf"
            >
              <button className="bg-yellow-500 text-black font-bold py-2.5 px-6 sm:py-3 sm:px-8 rounded-md hover:bg-yellow-600 transition-all duration-300 w-60 sm:w-auto text-xs sm:text-sm md:text-base cursor-pointer">
                Curriculo
              </button>
            </a>
            <a href="" target="_blank">
              <button className="border border-yellow-500 text-yellow-700 font-bold py-2.5 px-6 sm:py-3 sm:px-8 rounded-md hover:bg-yellow-500 hover:text-black transition-all duration-300 w-60 sm:w-auto text-xs sm:text-sm md:text-base cursor-pointer">
                Conecte!
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
