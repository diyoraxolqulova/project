


import React, { useState, useEffect } from 'react';
import './About.scss';

export default function About() {
  const testimonials = [
    { text: "Amazing pastries!", author: "Emily R." },
    { text: "Love their coffee!", author: "Michael T." },
    { text: "Best bakery in town!", author: "Sarah K." }
  ];

  const team = [
    { name: "Alice L.", role: "Head Baker", img: "https://i.pinimg.com/736x/d2/35/47/d2354797cfb995122e8bf0248cb1fd76.jpg" },
    { name: "John D.", role: "Pastry Chef", img: "https://i.pinimg.com/1200x/44/d2/c2/44d2c2523a37ff488a966d40e73862dc.jpg" },
    { name: "Maria S.", role: "Barista", img: "https://i.pinimg.com/736x/7e/cd/6c/7ecd6ca588302031b422bd7f9121716e.jpg" }
  ];

  const stats = [
    { number: "30+", label: "Years of Service" },
    { number: "5000+", label: "Pastries Sold" },
    { number: "100+", label: "Happy Customers" }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1 data-aos="flip-up">The Story Behind The Pastry</h1>
          <p data-aos="flip-up">About Us</p>
        </div>
        <div className="zigzag"></div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about">
        <h2 data-aos="flip-up">Your Local Patisserie & Café, Serving Customers for 30 years</h2>
        <p data-aos="flip-up" className="welcome">Welcome to Patio.Time</p>
        <p data-aos="flip-up">
          PatioTime Patisserie continues to innovate and perfect its traditions,
          making pastries, desserts, breads and other delicacies by hand. We are
          committed to providing our customers with fresh baked treats made with
          high quality seasonal ingredients.
        </p>
      </section>

      {/* TEAM SECTION */}
      <section className="team">
        <h2 data-aos="flip-up">Meet Our Team</h2>
        <div className="team-grid">
          {team.map((member, idx) => (
            <div className="team-card" key={idx}>
              <img data-aos="flip-up" src={member.img} alt={member.name} />
              <h4 data-aos="flip-up">{member.name}</h4>
              <p data-aos="flip-up">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS / MILESTONES */}
      <section className="stats">
        <div className="stats-grid">
          {stats.map((item, idx) => (
            <div className="stat-card" key={idx}>
              <h3 data-aos="zoom-in-down">{item.number}</h3>
              <p data-aos="zoom-in-down">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOM GALLERY */}
      <section className="custom-gallery">
        <div className="gallery-grid">
          {/* LEFT */}
          <div className="left" data-aos="fade-right">
            <img
              src="https://i.pinimg.com/1200x/ab/d9/ed/abd9ed816d3c68468404c5cd8cd37147.jpg"
              alt="Left Top"
              className="horizontal"
            />
            <div className="left-bottom">
              <img
                src="https://i.pinimg.com/736x/34/e5/e0/34e5e02f6c963b37ad1b431998a75c98.jpg"
                alt="Left Bottom 1"
                className="square"
              />
              <img
                src="https://i.pinimg.com/736x/3b/48/91/3b4891ef0a7fd93b45e1ef61c29a04e0.jpg"
                alt="Left Bottom 2"
                className="square"
              />
            </div>
          </div>

          {/* CENTER */}
          <div className="center" data-aos="flip-down">
            <img
              src="https://i.pinimg.com/736x/48/09/7c/48097cadd70d3c74b709134ac014b9c7.jpg"
              alt="Center Big"
              className="big"
            />
          </div>

          {/* RIGHT */}
          <div className="right" data-aos="fade-left">
            <div className="right-top">
              <img
                src="https://i.pinimg.com/1200x/6a/34/73/6a347326c8c3bc72a8b3f291a1bcc9a3.jpg"
                alt="Right Top 1"
                className="rectangle"
              />
              <img
                src="https://i.pinimg.com/736x/78/a0/54/78a05431d7121a3934de6cdc7813e555.jpg"
                alt="Right Top 2"
                className="rectangle"
              />
            </div>
            <img
              src="https://i.pinimg.com/1200x/7f/82/03/7f8203e017ad739de46f6d5cba8b219f.jpg"
              alt="Right Bottom"
              className="horizontal"
            />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-gallery">
        <div className="contact-container">
          <div className="contact-text">
            <p data-aos="fade-right">RIGHT HERE WAITING</p>
            <h2 data-aos="fade-right">
              VISIT OUR <br /> RESTAURANT
            </h2>
            <p data-aos="fade-right">
              We see our customers as invited guests to a party, and we are the
              hosts. Piazza della Signoria, 1050122. Firenze. Italy
            </p>
            <p data-aos="fade-right">M: booking@patiotime.com</p>
            <p data-aos="fade-right">T: +39 055 1234567</p>
            <button>get directions</button>
          </div>
          <div className="contact-images" data-aos="fade-left">
            <img
              src="https://i.pinimg.com/736x/f8/a2/8e/f8a28e3819f1537b6ee149749d2f8e0b.jpg"
              alt="Contact 1"
            />
            <img
              src="https://i.pinimg.com/736x/ae/f5/67/aef5670c80a7031b3edbec4008c48b1c.jpg"
              alt="Contact 2"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials" data-aos="zoom-in">
        <h2 data-aos="zoom-in">What Our Customers Say</h2>
        <div className="testimonial-card">
          <p data-aos="zoom-in">"{testimonials[index].text}"</p>
          <h4 data-aos="zoom-in">- {testimonials[index].author}</h4>
        </div>
      </section>
    </div>
  );
}
