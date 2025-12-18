import { useEffect } from "react";
import "./Home.scss";

export default function Home() {
  const images = [
    { src: "https://i.pinimg.com/1200x/3e/3f/8f/3e3f8f6b4c69e45dcd494a78de534f07.jpg", name: "Pastry" },
    { src: "https://i.pinimg.com/736x/c5/8c/c0/c58cc0bf8e436a591db30a86dd68761a.jpg", name: "Dessert" },
    { src: "https://i.pinimg.com/1200x/1c/21/18/1c2118858c5013bf77ddd2174eeecaea.jpg", name: "Bread" },
  ];

  // ================= Scroll Animations =================
  useEffect(() => {
    const sections = document.querySelectorAll(".section-animate");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}

      <div className="hero section-animate">
        <div className="hero-overlay">
          <h1 data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">Your Local Patisserie & Café</h1>
          <h2 data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">Serving Customers for 30 years</h2>
        </div>
        <svg className="zigzag" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,80 C360,0 720,160 1080,0 1440,80 L1440,100 L0,100 Z" />
        </svg>
      </div>

      {/* Info Section */}
      <section className="info-section section-animate">
        <div className="info-container">
          <p data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">
            Welcome to Patio.Time<br />
            PatioTime Patisserie continues to innovate and perfect its traditions, making pastries, desserts, breads and other delicacies by hand. We are committed to providing our customers with fresh baked treats that are made with high quality seasonal ingredients.
          </p>
          <button className="discover-btn">Discover More</button>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section section-animate" >
        <div className="gallery-container">
          {images.map((img, index) => (
            <div key={index} className="gallery-item" data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000">
              <img src={img.src} alt={img.name} />
              <h3 >{img.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section section-animate">
        <div className="story-container">
          <img data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine"  
            src="https://i.pinimg.com/736x/6f/e1/c5/6fe1c5185ac0cb278416a3c6ad36fb3c.jpg"
            alt="Left Side"
            className="side-img"
          />
          <div className="story-text">
            <h2  data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">The Story Behind Patio.Time</h2>
            <h3 data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">Baked with Love</h3>
            <p data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">
              PatioTime Patisserie and Cafe serves a wide array of bread, pastries, and coffee to
              customers in Paris, France. We are a bakery and cafe dedicated to providing our
              customers with fresh-baked treats that are made using quality ingredients.
            </p>
            
          </div>
          <img data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine"
            src="https://i.pinimg.com/1200x/25/70/5e/25705e4d6fe550c7f968f76b19e3040b.jpg"
            alt="Right Side"
            className="side-img"
          />
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section section-animate" >
        <div className="experience-container">
          <div className="experience-text">
            <p className="small-text" data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">
              Come for our fresh, delicious fare, and stay for a dining experience you won’t forget.
            </p >
            <h2 className="large-text" data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">
              HAPPY HOURS. TASTY LUNCHES. ROMANTIC DINNERS. ENJOY GOOD TIMES WITH US.
            </h2>
            <button className="menu-btn">EXPLORE OUR MENU</button>
          </div>
          <div className="experience-image">
            <img data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" src="https://i.pinimg.com/736x/51/73/3c/51733ca97b4b06ceba21ca129276022e.jpg" alt="Dining Experience" />
          </div>
        </div>
      </section>

      {/* Catering Hero */}
      <section className="catering-hero section-animate">
        <img  src="https://i.pinimg.com/1200x/fd/a0/fe/fda0feacd46ead32e30d112e9ba26bf8.jpg" alt="Catering Event" className="background-img" />
        <div className="catering-overlay">
          <div className="text-box">
            <p data-aos="zoom-in-up" className="small-text">
              Our catering experts can help you create a lasting impression for that very special occasion
            </p>
            <h2 data-aos="zoom-in-up" className="large-text">WEDDINGS & EVENTS CATERING</h2>
            <button data-aos="zoom-in-up" className="discover-btn">DISCOVER MORE</button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section section-animate">
        <div className="products-container">
          {[
            { name: "Chocolate Cake", price: "$15", img:  "https://i.pinimg.com/1200x/f8/2b/fe/f82bfef68e63d2d4fe40fe46f4673245.jpg" },
            { name: "Chocolate-Covered Strawberry", price: "$12", img: "https://i.pinimg.com/736x/09/b5/2b/09b52b8de1e3a12942fca34cc8161b7f.jpg" },
            { name: "Croissant", price: "$5", img: "https://i.pinimg.com/1200x/96/f3/34/96f334fb8e9ae338c4a05df021f2b255.jpg" },
          ].map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.img} alt={product.name} />
              <div className="overlay">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}




