// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

const AboutSection = () => {
  const transition = {
    duration: 0.6,
    delay: 0.2,
    ease: [0, 0.71, 0.2, 1.01],
  };

  return (
    <div
      className="min-h-screen bg-orange-50 flex flex-col items-left justify-center overflow-hidden text-left pt-24 pb-12 p-8"
      id="about"
    >
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-44  w-full">
        <div className="w-80 md:w-2/3 lg:w-2/3 flex justify-center lg:justify-start">
          <motion.img
            className="rounded-xl"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              scale: { type: "spring", visualDuration: 0.2, bounce: 0.5 },
            }}
            src="../../public/assets/monicaimg.jpg"
            alt=""
          />
        </div>

        <div className="lg:w-1/2 text-left lg:text-left order-2 lg:order-1 lg:mt-0 relative lg:pl-10">
          <motion.h1
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={transition}
            className="text-3xl text-orange-400 font-bold"
          >
            Sobre mim
          </motion.h1>
          <h3 className="text-gray-600 text-sm">Terapia focada na emoção!</h3>
          <motion.p
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={transition}
            className="font-bold text-yellow-800"
          >
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum
            dolor ad sequi et accusantium sed error quibusdam. Illum unde
            eveniet veritatis corporis in, inventore quaerat ea quibusdam eaque
            omnis nobis. Lorem ipsum, dolor sit amet consectetur adipisicing
            elit. Repellendus vel nemo voluptatibus similique dignissimos neque
            accusantium numquam architecto molestias? Ducimus atque earum
            eligendi aliquid fugit dignissimos consectetur porro magnam
            voluptatibus! Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Fuga culpa modi, aliquid quam eligendi, consequuntur ratione
            cupiditate magni cumque veniam expedita totam minima facilis
            provident esse, beatae in. Atque, tenetur. Lorem ipsum dolor sit
            amet consectetur, adipisicing elit. Atque obcaecati dolores libero
            debitis eius mollitia, provident tempora ipsum nobis voluptas nihil
            adipisci quasi cum laborum. Possimus excepturi consectetur fuga
            expedita.
          </motion.p>
        </div>
        <div className="lg:w-1/2 text-left lg:text-left order-2 lg:order-1 lg:mt-0 relative lg:pl-10">
          <motion.h3
          initial={{opacity: 0, x:-60}}
          whileInView={{opacity:1,x:0}}
          transition={{transition}}
          className="text-orange-400 font-bold text-2xl"
          >Minha abordagem</motion.h3>
          <motion.h3
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={transition}
          className="text-gray-600 text-sm"
          >Saiba mais sobre a minha abordagem!</motion.h3>
          <motion.p
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={transition}
            className="font-bold text-yellow-800"
          >
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum
            dolor ad sequi et accusantium sed error quibusdam. Illum unde
            eveniet veritatis corporis in, inventore quaerat ea quibusdam eaque
            omnis nobis. Lorem ipsum, dolor sit amet consectetur adipisicing
            elit. Repellendus vel nemo voluptatibus similique dignissimos neque
            accusantium numquam architecto molestias? Ducimus atque earum
            eligendi aliquid fugit dignissimos consectetur porro magnam
            voluptatibus! Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Fuga culpa modi, aliquid quam eligendi, consequuntur ratione
            cupiditate magni cumque veniam expedita totam minima facilis
            provident esse, beatae in. Atque, tenetur. Lorem ipsum dolor sit
            amet consectetur, adipisicing elit. Atque obcaecati dolores libero
            debitis eius mollitia, provident tempora ipsum nobis voluptas nihil
            adipisci quasi cum laborum. Possimus excepturi consectetur fuga
            expedita.
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
