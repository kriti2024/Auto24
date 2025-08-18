import React from 'react';
import ivoryCoast from "../assets/images/ivory-coast.png";
import morocco from "../assets/images/morocco.png";
import rwanda from "../assets/images/rwanda.png";
import senegal from "../assets/images/senegal.png";
import southAfrica from "../assets/images/southafrica.png";

const Footer: React.FC = () => {
  return (
    <footer className="w-full flex flex-col items-center font-inter max-w-[1440px] mx-auto ">
      <div className="w-full bg-[#1F335A] py-[36px] px-[80px] md:px-20 sm:px-10">
        <div className="w-full max-w-[1440px] mx-auto flex justify-between flex-wrap gap-x-8 gap-y-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-[12px] uppercase  w-[120px] h-[19px]">Popular Makes</h3>
            <div className="w-8 h-0.5 bg-white"></div>
            <ul className="space-y-4 text-[16px]">
              <li className="text-white">Used Abarth</li>
              <li className="text-white">Used Chrysler</li>
              <li className="text-white">Used Dodge</li>
              <li className="text-white">Used Jeep</li>
              <li className="text-white">Used Maserati</li>
              <li className="text-white">Used Peugeot </li>
            </ul>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-[12px] uppercase  w-[120px] h-[19px]">Popular Car Types</h3>
            <div className="w-8 h-0.5 bg-white"></div>
            <ul className="space-y-4 text-[16px]">
              <li className="text-white">Used SUV</li>
              <li className="text-white">Used Pickup</li>
              <li className="text-white">Used Sedan</li>
              <li className="text-white">Used Van</li>
              <li className="text-white">Used Coupe</li>
              <li className="text-white">Used Wagon</li>
            </ul>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-[12px] uppercase  w-[104px] h-[19px]">Explore</h3>
            <div className="w-8 h-0.5 bg-white"></div>
            <ul className="space-y-4 text-[16px]">
              <li className="text-white">Buy Cars</li>
              <li className="text-white">Sell Cars</li>
              <li className="text-white">Blogs</li>
              <li className="text-white">Finance</li>
              <li className="text-white">Account</li>
              <li className="text-white">Press</li>
            </ul>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-[12px] uppercase  w-[104px] h-[19px]">About Us</h3>
            <div className="w-8 h-0.5 bg-white"></div>
            <ul className="space-y-4 text-[16px]">
              <li className="text-white">Contact Us</li>
              <li className="text-white">About Us</li>
              <li className="text-white">FAQ</li>
              <li className="text-white">Careers</li>
              <li className="text-white">Terms of Use</li>
              <li className="text-white">Privacy Policy </li>
            </ul>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Follow Us</h3>
            <div className="w-8 h-0.5 bg-white"></div>
            <ul className="space-y-4">
              <li className="text-white">Facebook </li>
              <li className="text-white">Instagram </li>
              <li  className="text-white">Tiktok </li>
              <li className="text-white">Whatsapp</li>
              <li className="text-white">YouTube</li>
              <li className="text-white">Linkedin </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="w-full bg-[#091731] py-6 px-14 md:px-10 sm:px-6">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col justify-center items-center text-center gap-6">
          <p className="text-gray-300 w-[321px] h-[18px] text-[13px]">Copyright © Africar Group Pty Ltd - All rights reserved.</p>
          <p className="text-gray-300 max-w-4xl leading-relaxed w-[820px] h-[36px] text-[13px]">
            AUTO24.MA is the property of AUTO OCCASIONS MAROC, a subsidiary of Africar Group Pty Ltd, a company registered in Casablanca, Morocco - RC 578207 / ICE 003273217000035 / TP 31608845.
          </p>
          <div className="flex items-center justify-center flex-wrap gap-6 text-gray-300 test-[16px]">
            <span className='w-[179px] h-[16px] text-[16px]'>Buy and sell used cars in</span>
            <div className="flex items-center flex-wrap gap-6">
              <span className="flex items-center gap-2">
                <span className="text-lg"><img src={ivoryCoast} className='w-[16px] h-[16px]'/></span>
                <span>Côte d'Ivoire</span>
              </span>
              <span className="text-gray-500">|</span>
              <span className="flex items-center gap-2">
                <span className="text-lg"><img src={morocco} className='w-[24px] h-[16px]'/></span>
                <span>Morocco</span>
              </span>
              <span className="text-gray-500">|</span>
              <span className="flex items-center gap-2">
                <span className="text-lg"> <img src={rwanda} className='w-[24px] h-[16px]'/></span>
                <span>Rwanda</span>
              </span>
              <span className="text-gray-500">|</span>
              <span className="flex items-center gap-2">
                <span className="text-lg"><img src={senegal} className='w-[24px] h-[16px]'/></span>
                <span>Senegal</span>
              </span>
              <span className="text-gray-500">|</span>
              <span className="flex items-center gap-2">
                <img src={southAfrica} className='w-[24px] h-[16px]'/>
                <span>South Africa</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
