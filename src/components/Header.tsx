import { navLinks, contactInfo } from "../constant/nav";

function Header() {
  return (
    <nav className="mb-0 flex  items-center py-0 px-[40px] border-b border-[#ddd] bg-white h-20 w-full max-w-[1440px] gap-6 mx-auto text-16px in-[#454545] shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] p-4 font-sofia">
      <div className="h-[80px] w-[80px] shrink-0">
        <img src={contactInfo.logo.img} alt={contactInfo.logo.alt} />
      </div>
      <div className="w-88.5">
        <ul className="flex  no-underline w-88 h-5.5 gap-6 text-base">
          {navLinks.map((link, index) => (
            <li key={index}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="pl-70 flex items-center space-x-2">
        <span className="h-6 w-6 rounded-[500px] ">
          <img
            src={contactInfo.phone.img}
            alt={contactInfo.phone.alt}
          />
        </span>
        <span className="w-45 ">
          <span className=" w-[57px] h-[18px] size-[13px]  ">Call Us At</span>
          <span className=" w-[89px] h-[21px] font-bold size-[16px] ml-1.5">{contactInfo.phoneNumber}</span>
        </span>
        <span className="flex items-center gap-x-0.5">
          <img
            src={contactInfo.location.img}
            className="h-5.5"
            alt={contactInfo.location.alt}
          />
          <span className="pr-5">{contactInfo.findUsLink}</span>
          <div className="h-10 border-l border-gray-300"></div>
        </span>
        <span className="flex items-center gap-x-0.5">
          <img
            src={contactInfo.flagImage.img}
            alt={contactInfo.flagImage.alt}
            className="pl-3 h-4.5 mr-1"
          />
          FR <span className="pr-6">&#9662;</span>
        </span>
        <div className="pl-5 h-10 border-l border-gray-300"></div>
        <a
          href={contactInfo.loginLink}
          className="ml-6 flex w-23.75 h-11 rounded-sm p-3 gap-2 border border-gray"
        >
          <img
            src={contactInfo.profileImg.img}
            alt={contactInfo.profileImg.alt}
          />
         <span className="font-bold text-sm">LOGIN</span> 
        </a>
      </div>
    </nav>
  );
}

export default Header;
