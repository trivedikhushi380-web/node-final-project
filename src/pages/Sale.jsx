
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

function Sale() {
  return (
    <div>
      <div
        className="text-white text-center py-5"
        style={{
          backgroundImage: "linear-gradient(#0006,#0006), url(https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "350px"
        }}
      >
        <h1 className="display-3 fw-bold mt-5">MEGA SALE</h1>
        <h2>UP TO 50% OFF</h2>
        <Link to="/catalog" className="btn btn-light mt-3">
          Shop Now
        </Link>
      </div>

      <div className="container py-5">
        <h2 className="text-center mb-4">Sale Products</h2>

        <div className="row">
          {products.slice(0, 4).map((item) => (
            <div className="col-md-3 col-6 mb-4" key={item.id}>
              <div className="card h-100">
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
    </div>
  );
}

export default Sale;
