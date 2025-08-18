import { heroContent } from "../constant/hero";
//import "./../Style/Hero.css";

function Hero() {
  return (
    <section className="flex items-start justify-between gap-10 pl-12 py-8 min-h-158 bg-orange-100 max-w-[1440px] mx-auto">
      <div className="">
        <h1 className="w-[504px] h-[252px] font-darker text-[76px] font-black leading-[1.1] mb-6 tracking-[-2px]">
          {heroContent.title}{" "}
          <span className="bg-orange-600 w-[125px] h-[72px] top-[297px] left-[76px]">{heroContent.highlightBuy}</span>{" "}
          Or{" "}
          <span className="bg-green [125px] h-[72px]">{heroContent.highlightSell}</span>{" "}
          {heroContent.subtitle}
        </h1>

        <div className="flex w-[479px] h-[50px] bg-white border border-gray-300 rounded-md  mb-4 pl-5">
          <input
            type="text"
            placeholder={heroContent.searchPlaceholder}
            className="flex-1 px-4 outline-none"
          />
            <div className="relative flex ">
            <img
              src={heroContent.magnifier.img} 
              alt={heroContent.magnifier.alt}
              className="h-[20px] items-center mt-[10px] pr-[20px]"
            />
            </div>
        </div>
          <div className="flex items-center">
            <button className="bg-blue text-white px-2 py-4 w-[479px] h-[50px] rounded-md items-center ">
              <span className="w-[99px] h-[20px] font-[14px]">{heroContent.viewCarsText}</span>
            </button>
          </div>

        <p className="text-sm mt-[15px]">
          Want to sell your car?{" "}
          <a href="#" className="text-black font-semibold underline">
            {heroContent.sellCarText}
          </a>
        </p>
      </div>
      <div className="flex-shrink-0">
        <img
          src={heroContent.heroImg.img}
          alt={heroContent.heroImg.alt}
          className="w-[850px] h-[435px] object-cover"
        />
      </div>
    </section>
  );
}

export default Hero;