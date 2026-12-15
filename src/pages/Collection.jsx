
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

function Collection() {
  const categories = [
    {
      name: "Men Collection",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700"
    },
    {
      name: "Women Collection",
      image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700"
    },
    {
      name: "Shoes Collection",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    }
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Our Collections</h1>

      <div className="row">
        {categories.map((item) => (
          <div className="col-md-4 mb-4" key={item.name}>
            <div className="card border-0 shadow-sm">
              <img
                src={item.image}
                alt={item.name}
                style={{ height: "350px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h4>{item.name}</h4>
                <Link to="/catalog" className="btn btn-dark">
                  Explore Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-center mt-5 mb-4">All Products</h2>
      <div className="row">
        {products.slice(0, 4).map((item) => (
          <div className="col-md-3 col-6 mb-4" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
              className="img-fluid"
            />
            <h6 className="mt-2">{item.name}</h6>
            <p>₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Collection;
