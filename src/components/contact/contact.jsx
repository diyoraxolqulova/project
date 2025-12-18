import React from "react";
import "./Contact.scss";

export default function Contact() {
  return (
    <>
      {/* HERO */}
          <section className="hero-section">
      <div className="hero-overlay"  data-aos="zoom-in"> 
        <div className="hero-content">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you</p>
          
        </div>
      </div>
      <div className="zigzag"></div>
    </section>
      

      {/* LOCATION SECTION */}
      <section className="contact-location">
  <div className="location-text" data-aos="zoom-in-down">
    <h4>Our Location</h4>
    <h2>Where to find us</h2>
    <p >
      The Patio Time Cafe is located on Silk Street, in the heart of London
      city, on the edge of Soho. Lorem ipsum dolor sit amet, consectetuer
      adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
    </p>
    <p>
      Cum sociis natoque penatibus et magnis dis parturient montes, nascetur
      ridiculus mus. Donec quam felis, ultricies nec.
    </p>

    <div className="store-container">
      <div className="store">
        <h3>Paris Main Store</h3>
        <p>
          27, Avenue de la Jonchère
          <br />
          78170 La Celle Saint Cloud
        </p>
        <p>
          Tel: +33 144 234567
          <br />
          Email: hello@patiotimefr.com
        </p>
        <p>
          <strong>Working Hour :</strong>
          <br />
          Monday – Friday 10:00 – 20:00
          <br />
          Saturday – Sunday 10:00 – 21:00
        </p>
        <a href="#">Get Directions</a>
      </div>

      <div className="store">
        <h3>Rome Main Store</h3>
        <p>Via Torino, 180, 00182 Roma RM, Italy</p>
        <p>
          Tel: +39 055 1234567
          <br />
          Email: hello@patiotimeit.com
        </p>
        <p>
          <strong>Working Hour :</strong>
          <br />
          Monday – Friday 09:00 – 22:00
          <br />
          Saturday – Sunday 11:00 – 00:00
        </p>
        <a href="#">Get Directions</a>
      </div>
    </div>
  </div>

  <div className="location-image">
    <img data-aos="zoom-in-down"
      src="https://i.pinimg.com/736x/4a/b2/57/4ab25760d87d098e86e83141c8f797eb.jpg"
      alt="Cafe location"
    />
  </div>
  
</section>
  <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47928.34962092133!2d69.22675721208495!3d41.34100965747711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b8000fe0597%3A0x9562f93501c47c05!2sHazrati%20Imam%20complex!5e0!3m2!1sen!2s!4v1766047656317!5m2!1sen!2s"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>

    </>
  );
}