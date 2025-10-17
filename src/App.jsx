import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "University Hoodie",
      price: "₹999",
      chart: "★★★★☆",
      description: "Soft cotton hoodie with university logo.",
      image: "/hoodie.jpg",
      fullDescription:
        "This premium hoodie is made with high-quality cotton and features the official university logo. Perfect for cold weather and campus vibes!",
    },
    {
      id: 2,
      name: "Notebook Set",
      price: "₹299",
      chart: "★★★☆☆",
      description: "Pack of 3 ruled notebooks.",
      image: "/notebook.jpg",
      fullDescription:
        "A set of 3 ruled notebooks with smooth, durable pages. Ideal for lectures, notes, and project work.",
    },
    {
      id: 3,
      name: "University Mug",
      price: "₹249",
      chart: "★★★★★",
      description: "Ceramic mug with logo print.",
      image: "/cup.jpg",
      fullDescription:
        "Enjoy your morning coffee with this stylish university mug. Dishwasher and microwave safe, featuring a sleek matte finish.",
    },
  ];

  return (
    <div className="app-container">
      <h1 className="title">University Store</h1>
      <div className="product-list">
        {products.map((product) => (
          <div
            className="product-card"
            key={product.id}
            onClick={() => setSelectedProduct(product)}
          >
            <img src={product.image} alt={product.name} className="product-img" />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.chart}</p>
            <p>{product.description}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup">
            <button className="close-btn" onClick={() => setSelectedProduct(null)}>
              ✖
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="popup-img"
            />
            <h2>{selectedProduct.name}</h2>
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <p><strong>Rating:</strong> {selectedProduct.chart}</p>
            <p className="popup-description">{selectedProduct.fullDescription}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;