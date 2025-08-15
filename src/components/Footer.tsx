import "./../Style/Footer.css";
import FooterColumn from "./FooterColumn";
import { footerSections, footerBottom } from "../constant/FooterData";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {footerSections.map((section, idx) => (
          <FooterColumn key={idx} title={section.title} links={section.links} />
        ))}
      </div>
      <div className="footer-bottom">
        <p className = "copyright">{footerBottom.copyright}</p>
        <p className="footer-info">{footerBottom.info}</p>

        <div className="footer-flags">
          <span>Buy and sell used cars in</span>
          {footerBottom.countries.map((country, index) => (
            <div key={index} className="footer-flag-item">
              <img src={country.img} alt={country.alt} className="footer-flag-img" />
              <span>{country.alt} | </span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
