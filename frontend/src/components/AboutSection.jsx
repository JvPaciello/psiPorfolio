const AboutSection = () => {
  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-left justify-center overflow-hidden text-left pt-24 pb-12 p-8" id="about">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-44  w-full">

        <div className="w-100 md:w-2/3 lg:w-1/3 flex justify-center lg:justify-start">
          <img src="../../public/assets/aboutpalestra.png" alt="" />
        </div>

        <div className="lg:w-1/2 text-left lg:text-left order-2 lg:order-1 lg:mt-0 relative lg:pl-10">
          <h1 className="text-3xl text-orange-400 font-bold">Sobre mim</h1>
          <h3 className="text-gray-600 text-sm">
            Terapia focada na emoção!
          </h3>
          <p className="font-bold text-yellow-800">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum dolor ad sequi et accusantium sed error quibusdam. Illum unde eveniet veritatis corporis in, inventore quaerat ea quibusdam eaque omnis nobis. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus vel nemo voluptatibus similique dignissimos neque accusantium numquam architecto molestias? Ducimus atque earum eligendi aliquid fugit dignissimos consectetur porro magnam voluptatibus! Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga culpa modi, aliquid quam eligendi, consequuntur ratione cupiditate magni cumque veniam expedita totam minima facilis provident esse, beatae in. Atque, tenetur. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque obcaecati dolores libero debitis eius mollitia, provident tempora ipsum nobis voluptas nihil adipisci quasi cum laborum. Possimus excepturi consectetur fuga expedita.</p>
        </div>

      </div>
    </div>
  );
};

export default AboutSection;
