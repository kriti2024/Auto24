import React from "react";

interface FooterColumnProps {
  title: string;
  links: string[];
}

const FooterColumn: React.FC<FooterColumnProps> = ({ title, links }) => {
  return (
    <div className="footer-column">
      <h4 className="footer-title">{title}</h4>
      <ul className="footer-list">
        {links.map((link, index) => (
          <li key={index} className="footer-list-item">
            {link}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;
