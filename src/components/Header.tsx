import { navLinks, contactInfo } from "../constant/nav";
import "./../Style/Header.css";

function Header() {
  return (
    <nav className="mb-0 flex  items-center py-0 px-[40px] border-b border-[#ddd] bg-white h-20 w-full max-w-[1440px] gap-6 mx-auto text-16px in-[#454545]">
      <div className="h-20 w-20 shrink-0">
        <img src={contactInfo.logo.img} alt={contactInfo.logo.alt} />
      </div>
      <div className="w-full">
        <ul className="flex  no-underline w-88 h-5.5 gap-6 text-base">
          {navLinks.map((link, index) => (
            <li key={index}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center space-x-2">
        <span className="h-6 w-6 rounded-[500px] ">
          <img
            src={contactInfo.phone.img}
            alt={contactInfo.phone.alt}
          />
        </span>
        <span className="w-38 ">
          <span className="w-14.25 h-4.5 text-sm">Call Us At</span>
          <span className="w-22.25 h-5.25 text-sm">{contactInfo.phoneNumber}</span>
        </span>
        <span className="location-section">
          <img
            src={contactInfo.location.img}
            className="location"
            alt={contactInfo.location.alt}
          />
          <span>{contactInfo.findUsLink}</span>
        </span>
        <span className="lang-section">
          <img
            src={contactInfo.flagImage.img}
            alt={contactInfo.flagImage.alt}
            className="flag"
          />
          FR <span className="dropdown">&#9662;</span>
        </span>
        <a
          href={contactInfo.loginLink}
          className="flex w-23.75 h-11 rounded-sm p-3 gap-2 border border-gray"
        >
          <img
            src={contactInfo.profileImg.img}
            alt={contactInfo.profileImg.alt}
            className="login-icon"
          />
          LOGIN
        </a>
      </div>
    </nav>
  );
}

export default Header;
