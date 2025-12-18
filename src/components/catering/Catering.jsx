// // import React from "react";
// // import "./Catering.scss";

// // export default function CateringHeroSection() {
// //   const galleryItems = [
// //     { id: 1, img: "https://i.pinimg.com/736x/80/28/0f/80280ff8392ebc418c64c39ba0058bd0.jpg", title: "Title 1", desc: "Description 1" },
// //     { id: 2, img: "https://i.pinimg.com/736x/7b/28/86/7b288691be4959b67e99dff21283cea1.jpg", title: "Title 2", desc: "Description 2" },
// //     { id: 3, img: "https://i.pinimg.com/736x/13/6a/e5/136ae520053fe461c57587e22eba64e7.jpg", title: "Title 3", desc: "Description 3" },
// //   ];

// //   return (
// //     <>
// //       {/* HERO SECTION */}
// //       <section className="catering-hero">
// //         <div className="overlay">
// //           <h1>Catering</h1>
// //         </div>
// //       </section>

// //       {/* MAIN SECTION */}
// //       <section className="catering-section main-section">
// //         <div className="main-content">
// //           <div className="image-block">
// //             <img
// //               src="https://i.pinimg.com/736x/4c/84/7d/4c847d1ee7fddf6c47fd0521a825c9d6.jpg"
// //               alt="Main Dish"
// //             />
// //           </div>
// //           <div className="text-block">
// //             <h1 className="well">
// //               <b>We’ll help you be <br /> the perfect host, <br /> and enjoy the party <br /> too</b>
// //             </h1>
// //             <p>
// //               Cubilia vestibulum interdum nisl a parturient a auctor <br />
// //               vestibulum taciti vel bibendum tempor <br />
// //               adipiscing suspendisse <br />
// //               posuere libero penatibus lorem at <br />
// //               interdum tristique iaculis redosan <br />
// //               condimentum a ac rutrum mollis consectetur.
// //               <br /><br />
// //               Aenean nascetur vehicula egestas a adipiscing a <br />
// //               est egestas suspendisse parturient diam adipiscing <br />
// //               mattis elementum velit pulvinar.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* INFO SECTION */}
// //       <section className="catering-section info-section">
// //         <div className="catering-content">
// //           <h2 className="for">Catering services for all your events</h2>
// //           <h3>Catering Information and Policies</h3>
// //           <p>
// //             <strong>DELIVERY:</strong> Corporate drop off catering are that we prepare fully in our kitchen and deliver the final product to our clients. No staff is required and no preparation is done onsite.
// //           </p>
// //           <p>
// //             <strong>DELIVERY AREA LOCATIONS:</strong> We deliver all over the Northern Virginia, Washington and Suburban Maryland area. Delivery charges vary based on the distance from our location. Please call for the rates to your office or venue.
// //           </p>
// //           <p>
// //             <strong>ORDERING:</strong> We require each order to be for a minimum of 10 or more people. We also ask for a minimum of 24 to 48 hours notice for all items in our menu. We do try to accommodate orders within 24 hours, but may be subject to availability and our delivery schedule.
// //           </p>
// //         </div>
// //       </section>

// //       {/* GALLERY SECTION */}
// //       <section className="gallery-section horizontal">
// //         {galleryItems.map((item) => (
// //           <div key={item.id} className="gallery-item">
// //             <div className="image-container">
// //               <img src={item.img} alt={item.title} />
// //               <div className="overlay">



// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </section>
// //     </>
// //   );
// // }


// import React, { useState } from "react";
// import "./Catering.scss";

// export default function CateringHeroSection() {
//   const [open, setOpen] = useState(null);

//   const toggleOpen = (id) => {
//     setOpen(open === id ? null : id);
//   };

//   const galleryItems = [
//     { id: 1, img: "https://i.pinimg.com/736x/80/28/0f/80280ff8392ebc418c64c39ba0058bd0.jpg", title: "Title 1", desc: "Description 1" },
//     { id: 2, img: "https://i.pinimg.com/736x/7b/28/86/7b288691be4959b67e99dff21283cea1.jpg", title: "Title 2", desc: "Description 2" },
//     { id: 3, img: "https://i.pinimg.com/736x/13/6a/e5/136ae520053fe461c57587e22eba64e7.jpg", title: "Title 3", desc: "Description 3" },
//   ];

//   return (
//     <>
//       {/* HERO SECTION */}
//       <section className="catering-hero">
//         <div className="overlay">
//           <h1>Catering</h1>
//           <button className="cta-btn">Book Now</button>
//         </div>
//       </section>

//       {/* MAIN SECTION */}
//       <section className="catering-section main-section">
//         <div className="main-content">
//           <div className="image-block">
//             <img
//               src="https://i.pinimg.com/736x/4c/84/7d/4c847d1ee7fddf6c47fd0521a825c9d6.jpg"
//               alt="Main Dish"
//             />
//           </div>
//           <div className="text-block">
//             <h1 className="well">
//               <b>We’ll help you be <br /> the perfect host, <br /> and enjoy the party <br /> too</b>
//             </h1>
//             <ul>
//               <li>Cubilia vestibulum interdum nisl a parturient a auctor</li>
//               <li>Vestibulum taciti vel bibendum tempor</li>
//               <li>Adipiscing suspendisse posuere libero penatibus</li>
//               <li>Interdum tristique iaculis redosan condimentum a ac rutrum</li>
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* INFO SECTION */}
//       <section className="catering-section info-section">
//         <div className="catering-content">
//           <h2 className="for">Catering services for all your events</h2>
//           <h3>Catering Information and Policies</h3>

//           <div className="info-card">
//             <h3 onClick={() => toggleOpen(1)}>DELIVERY</h3>
//             {open === 1 && <p>Corporate drop off catering are that we prepare fully in our kitchen and deliver the final product to our clients. No staff is required and no preparation is done onsite.</p>}
//           </div>

//           <div className="info-card">
//             <h3 onClick={() => toggleOpen(2)}>DELIVERY AREA LOCATIONS</h3>
//             {open === 2 && <p>We deliver all over the Northern Virginia, Washington and Suburban Maryland area. Delivery charges vary based on the distance from our location. Please call for the rates to your office or venue.</p>}
//           </div>

//           <div className="info-card">
//             <h3 onClick={() => toggleOpen(3)}>ORDERING</h3>
//             {open === 3 && <p>We require each order to be for a minimum of 10 or more people. We also ask for a minimum of 24 to 48 hours notice for all items in our menu. We do try to accommodate orders within 24 hours, but may be subject to availability and our delivery schedule.</p>}
//           </div>
//         </div>
//       </section>

//       {/* GALLERY SECTION */}
//       <section className="gallery-section horizontal">
//         {galleryItems.map((item) => (
//           <div key={item.id} className="gallery-item">
//             <div className="image-container">
//               <img src={item.img} alt={item.title} loading="lazy" />
//               <div className="overlay">
//                 <h2>{item.title}</h2>
//                 <p>{item.desc}</p>
//                 <button>View</button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </section>
//     </>
//   );
// }


import React from "react";
import "./Catering.scss";

export default function CateringHeroSection() {
  const galleryItems = [
    { id: 1, img: "https://i.pinimg.com/736x/80/28/0f/80280ff8392ebc418c64c39ba0058bd0.jpg", title: "Title 1", desc: "Description 1" },
    { id: 2, img: "https://i.pinimg.com/736x/7b/28/86/7b288691be4959b67e99dff21283cea1.jpg", title: "Title 2", desc: "Description 2" },
    { id: 3, img: "https://i.pinimg.com/736x/13/6a/e5/136ae520053fe461c57587e22eba64e7.jpg", title: "Title 3", desc: "Description 3" },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="catering-hero">
       
      </section>

      {/* MAIN SECTION */}
      <section className="catering-section main-section">
        <div className="main-content">
          <div className="image-block">
            <img data-aos="zoom-out"
              src="https://i.pinimg.com/736x/4c/84/7d/4c847d1ee7fddf6c47fd0521a825c9d6.jpg"
              alt="Main Dish"
            />
          </div>
          <div className="text-block">
            <h1 className="well" data-aos="zoom-out">
              <b >We’ll help you be <br /> the perfect host, <br /> and enjoy the party <br /> too</b>
            </h1>
            <ul data-aos="zoom-out">
              <li>Cubilia vestibulum interdum nisl a parturient a auctor</li>
              <li>Vestibulum taciti vel bibendum tempor</li>
              <li>Adipiscing suspendisse posuere libero penatibus</li>
              <li>Interdum tristique iaculis redosan condimentum a ac rutrum</li>
            </ul>
          </div>
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="catering-section info-section" data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000">
        <div className="catering-content">
          <h2 className="for">Catering services for all your events</h2>
          <h3>Catering Information and Policies</h3>

          <div className="info-cards">
            <div className="info-card">
              <div className="icon">🚚</div>
              <h4>Delivery</h4>
              <p>
                Corporate drop off catering – we prepare everything in our kitchen and deliver it. No staff needed onsite.
              </p>
            </div>

            <div className="info-card">
              <div className="icon">📍</div>
              <h4>Delivery Area</h4>
              <p>
                We deliver across Northern Virginia, Washington, and Suburban Maryland. Delivery fees vary depending on distance.
              </p>
            </div>

            <div className="info-card">
              <div className="icon">📝</div>
              <h4>Ordering</h4>
              <p>
                Minimum 10 people per order. Please give 24-48 hours notice. Orders within 24h may be available depending on schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="gallery-section horizontal"  data-aos="zoom-in">
        {galleryItems.map((item) => (
          <div key={item.id} className="gallery-item">
            <div className="image-container">
              <img src={item.img} alt={item.title} loading="lazy" />
              <div className="overlay">
            
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}



