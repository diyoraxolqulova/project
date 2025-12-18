
import React, { useState } from "react";
import "./blog.scss";

const posts = [
  { title: "Delicious Strawberry Desserts", date: "Sep 25, 2025", author: "Patio Chef", category: "Desserts", img: "https://i.pinimg.com/736x/51/73/3c/51733ca97b4b06ceba21ca129276022e.jpg" },
  { title: "Special Offers This Week", date: "Sep 22, 2025", author: "Patio Team", category: "Offers", img: "https://i.pinimg.com/736x/72/45/9c/72459c409b75e2435f5fe4c3ceba393b.jpg" },
  { title: "Weekend Discount: Buy 1 Get 1", date: "Sep 23, 2025", author: "Patio Team", category: "Offers", img: "https://i.pinimg.com/1200x/1b/c9/b1/1bc9b14d1615a18cdb5947ed60dc2b7c.jpg" },
  { title: "Our Freshly Baked Croissants", date: "Sep 18, 2025", author: "Patio Chef", category: "Bakery", img: "https://i.pinimg.com/736x/13/17/31/13173107f9089051a957fbf59f9a9712.jpg" },
  { title: "Chocolate-Covered Strawberries", date: "Sep 15, 2025", author: "Patio Chef", category: "Desserts", img: "https://i.pinimg.com/1200x/7a/6f/81/7a6f81291864f2745aad6e74ca3ecb55.jpg" },
];

const categories = ["All", "Desserts", "Offers", "Bakery"];

export default function BlogSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = selectedCategory === "All" ? posts : posts.filter(post => post.category === selectedCategory);

  return (
    <section className="blog-section">
      {/* Hero */}
      <section className="blog-hero">
        <div className="hero-content" data-aos="flip-up">
          <h1 >Our Blog</h1>
          <p>Stay updated with our latest specials, tips, and delicious treats!</p>
        </div>
      </section>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map(cat => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Post Grid */}
      <div className="blog-container" data-aos="fade-up"
     data-aos-anchor-placement="top-bottom">
        {filteredPosts.map((post, index) => (
          <div className="blog-card" key={index}>
            <div className="blog-image">
              <img src={post.img} alt={post.title} />
              <div className="overlay">
                <p className="category">{post.category}</p>
                <h3>{post.title}</h3>
                <p className="author">{post.author} | {post.date}</p>
                <button>Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
