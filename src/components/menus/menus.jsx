import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./menus.scss";

const products = [
  { id: 1, name: "Crepe Cake", price: "$39.00", img: "https://i.pinimg.com/736x/c7/62/5a/c7625a89cc85cdee799a2b535304bcaa.jpg" },
  { id: 2, name: "Macarons", price: "$15.00", img: "https://i.pinimg.com/1200x/b1/48/ff/b148ff8eb5a72abd59ffef2261959a36.jpg" },
  { id: 3, name: "Coffee", price: "$5.00", img: "https://i.pinimg.com/1200x/2f/53/13/2f53139ff4cb36a33ff4a9582b5be6a9.jpg" },
  { id: 4, name: "Tea", price: "$3.50", img: "https://i.pinimg.com/1200x/11/ae/c3/11aec3a0261630acbb6e3b07805c844d.jpg" },
  { id: 5, name: "Chocolate Cake", price: "$25.00", img: "https://i.pinimg.com/1200x/31/88/06/3188067aae5cba7c607ff76b845fa885.jpg" },
  { id: 6, name: "Cupcake", price: "$8.00", img: "https://i.pinimg.com/1200x/9a/36/fe/9a36fec0b2a1ea95644bf2bdc0c9bc24.jpg" },
  { id: 7, name: "Biscuit", price: "$4.50", img: "https://i.pinimg.com/736x/8e/cc/d5/8eccd5833fa9034d5b9b3e2b9495211f.jpg" },
  { id: 8, name: "Muffin", price: "$6.00", img: "https://i.pinimg.com/736x/a3/f0/17/a3f017fe1b50cf41cbc336ffd0fea2d0.jpg" },
  { id: 9, name: "Donut", price: "$3.00", img: "https://i.pinimg.com/1200x/86/ef/37/86ef37da52f511e8b3dbb1b2a384afaa.jpg" },
  { id: 10, name: "Croissant", price: "$7.00", img: "https://i.pinimg.com/1200x/cf/9b/af/cf9bafa8f904bb4c2aacf06cebf46331.jpg" },
  { id: 11, name: "Cheesecake", price: "$30.00", img: "https://i.pinimg.com/1200x/8a/5c/e7/8a5ce761ad5c8ebe51b49721bba9be11.jpg" },
  { id: 12, name: "Pudding", price: "$10.00", img: "https://i.pinimg.com/1200x/54/7b/88/547b884df5d1210b2d38a9b36c16151a.jpg" },
  { id: 13, name: "Brownie", price: "$12.00", img: "https://i.pinimg.com/736x/7b/26/a9/7b26a972c8e80794d937da3edbaf6a2f.jpg" },
  { id: 14, name: "Latte", price: "$6.50", img: "https://i.pinimg.com/736x/f8/c1/48/f8c148d97445247bb95f860419f83140.jpg" },
  { id: 15, name: "Espresso", price: "$4.00", img: "https://i.pinimg.com/736x/4c/28/e2/4c28e2420bf38c50120dba0cbaf42e8d.jpg" },
  { id: 16, name: "Cinnamon", price: "$4.00", img: "https://i.pinimg.com/1200x/14/18/7d/14187db8e8e418f4e269c34558b98f56.jpg" },
];

function Menu() {
  const [showOrder, setShowOrder] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "", address: "", email: "" });

  // AOS init
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const openOrder = (product) => {
    setSelectedProduct(product);
    setShowOrder(true);
  };

  const closeOrder = () => {
    setShowOrder(false);
    setFormData({ name: "", phone: "", address: "", email: "" });
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Zakaz qabul qilindi:\n${selectedProduct.name}\nIsm: ${formData.name}\nTel: ${formData.phone}\nAdres: ${formData.address}\nEmail: ${formData.email}`);
    closeOrder();
  };

  return (
    <div className="menu-section">
      <div className="hero"></div>

      <div className="menu-grid">
        {products.map((product, index) => {
          // qator bo‘yicha delay: har 5 ta keyin yana boshlanadi
          const rowDelay = (index % 5) * 100; // 0, 100, 200, 300, 400ms
          return (
            <div
              key={product.id}
              className="menu-card"
              data-aos="fade-up"
              data-aos-delay={rowDelay}
            >
              <img src={product.img} alt={product.name} />
              <div className="overlay">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
                <button onClick={() => openOrder(product)}>Order</button>
              </div>
            </div>
          );
        })}
      </div>

      {showOrder && (
        <div className="order-popup">
          <div className="order-content">
            <h2>Order: {selectedProduct.name}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Ism"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Telefon raqam"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Adres"
                value={formData.address}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <div className="buttons">
                <button type="submit">Send the order</button>
                <button type="button" onClick={closeOrder}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Menu;
