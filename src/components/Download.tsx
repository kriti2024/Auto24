import smartphone from "../assets/images/smartphone.png";
import applestore from "../assets/images/applestore.png";
import googleplay from "../assets/images/googleplay.png";

function Download() {
  return (
 <section className="w-full flex justify-center bg-[#F5F8FF] font-sofia max-w-[1440px] mx-auto">
      <div 
        className="w-full max-w-[1440px] h-[300px] flex flex-row items-center justify-between px-[160px] md:px-20 sm:px-10"
      >
        <div className="flex flex-col items-start justify-center mb-10 md:mb-0 md:mr-10 w-[516px] h-[151px] g-[24px] pl-[80px]">
          <div className="w-12 h-1 bg-blue-600 mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#454545] font-sofia-pro mb-4">
            Download the Auto24 App
          </h2>
          <p className="text-[#595959] font-outfit mb-8 max-w-md" style={{ fontSize: '14px', lineHeight: '28px' }}>
            Browse, buy, and sell with ease - your ultimate automotive companion
          </p>
          <div className="flex gap-4">
            <img 
              src={googleplay}
              alt="GET IT ON Google Play" 
              className="h-[48px] w-[166.15px]"
            />
            <img 
              src={applestore} 
              alt="Download on the App Store" 
              className="w-[177.07px] h-[48.11px]"
            />
          </div>
        </div>
        
        <div className="flex items-center justify-center">
          <img 
            src={smartphone} 
            alt="Smartphone Mockups" 
            className="max-w-[535px] h-[300px]"
          />
        </div>
      </div>
    </section>
  );
};
export default Download