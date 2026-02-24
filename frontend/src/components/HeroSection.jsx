// eslint-disable-next-line no-unused-vars
import {motion} from "motion/react";

const HeroSection = () => {

  const transition = {
    duration: 0.6,
    delay: 0.2,
    ease: [0, 0.71, 0.2, 1.01],
  }

  return (
    <div
      id="home"
      className="min-h-screen bg-orange-50 flex flex-col items-left justify-center overflow-hidden text-left p-10 pt-0 pb-12"
    >
      <div className="container mx-auto flex flex-col lg:flex-row-reverse items-center gap-8 w-full">
        <motion.div
        initial={{opacity:0, scale:0}}
        whileInView={{opacity:1, scale:1}}
        transition={{
          duration: 0.4,
          scale:{type:"spring", visualDuration:0.4, bounce:0.3}
        }}
        className="w-100 md:w-2/3 lg:w-2/3 flex justify-center lg:justify-end transform scale-x-[-1]"
        >
          <img src="../../public/assets/palestra2.png" alt="" className="rounded-full"/>
        </motion.div>
        <div className="w-full lg:w-1/2 text-center lg:text-left order-2 lg:order-1 lg:mt-0 text-blue-700">
          <p className="text-gray-600 text-sm sm:text-base md:text-lg">
            Olá! Me chamo
          </p>
          <motion.h1 
          initial={{opacity:0, x:-60}}
          whileInView={{opacity:1,x:0}}
          transition={transition}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-600 mt-1">
            Mônica Gouveia
          </motion.h1>
          <motion.h2 
          initial={{opacity:0, x:60}}
          whileInView={{opacity:1,x:0}}
          transition={transition} 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7x1 font-extrabold text-yellow-700 mt-1 leading-tight">
            Psicóloga
          </motion.h2>


          <motion.div
          initial={{opacity:0, x:60, y:60}}
          whileInView={{opacity:1,x:0,y:0}}
          transition={transition}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start items-center gap-3 sm:gap-4"
          >
              <a href="https://wa.me/22974037876?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta!" target="_blank" className="bg-yellow-500 text-black font-bold py-2.5 px-6 sm:py-3 sm:px-8 rounded-md hover:bg-yellow-600 hover:text-white transition-all duration-300 w-60 sm:w-auto text-xs sm:text-sm md:text-base cursor-pointer">
                Agendar consulta!
              </a>
              <a href="#about" className="bg-yellow-500 text-black font-bold py-2.5 px-6 sm:py-3 sm:px-8 rounded-md hover:bg-yellow-600 hover:text-white transition-all duration-300 w-60 sm:w-auto text-xs sm:text-sm md:text-base cursor-pointer">
                Saiba mais!
              </a>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
