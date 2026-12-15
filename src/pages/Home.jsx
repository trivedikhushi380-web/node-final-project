
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

function Home() {
  return (
    <>
      <div
        className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          minHeight: "500px",
          backgroundImage: "linear-gradient(#0005,#0005), url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div>
          <h1 className="display-3 fw-bold">NEW FASHION COLLECTION</h1>
          <p className="fs-5">Discover Your Perfect Style</p>
          <Link to="/catalog" className="btn btn-light px-4">
            Shop Now
          </Link>
        </div>
      </div>

      <div className="container py-5">
        <h2 className="text-center mb-4">Featured Products</h2>

        <div className="row">
          {products.slice(0, 4).map((item) => (
            <div className="col-md-3 col-6 mb-4" key={item.id}>
              <div className="card h-100 border-0 shadow-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6>{item.name}</h6>
                  <p>₹{item.price}</p>
                  <Link
                    to={`/catalog/product/${item.id}`}
                    className="btn btn-dark btn-sm"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
