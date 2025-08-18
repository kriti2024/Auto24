import { PhoneIcon, WhatsappLogoIcon, EnvelopeIcon } from "@phosphor-icons/react";


function InfoBanner() {
  return (
    <section className="w-full max-w-[1440px] mx-auto">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">Need Help? We are here to help</h2>
          <p className="contact-subtitle">Contact us through email or phone number</p>
        </div>
        
        <div className="contact-options">
          <div className="contact-option">
            <div className="contact-icon phone">
              <PhoneIcon size={24} />
            </div>
            <div className="contact-info">
              <h3>Phone Number</h3>
              <p>+212 635-130680</p>
            </div>
          </div>
          
          <div className="contact-option">
            <div className="contact-icon whatsapp">
              <WhatsappLogoIcon size={24} />
            </div>
            <div className="contact-info">
              <h3>Whatsapp</h3>
              <p>+212 635-130680</p>
            </div>
          </div>
          
          <div className="contact-option">
            <div className="contact-icon email">
              <EnvelopeIcon size={24} />
            </div>
            <div className="contact-info">
              <h3>Email Address</h3>
              <p>support@auto24.africa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoBanner;