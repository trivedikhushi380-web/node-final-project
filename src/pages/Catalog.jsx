
import React from "react";
import { Link } from "react-router-dom";

function Catalog() {
  const products = [
    {
      id: 1,
      name: "Men Casual T-Shirt",
      price: 499,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
      id: 2,
      name: "Women Fashion Dress",
      price: 899,
      image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },
    {
      id: 3,
      name: "Stylish Shoes",
      price: 1299,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
      id: 4,
      name: "Men Fashion",
      price: 799,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
    },
    {
      id: 5,
      name: "Casual Shirt",
      price: 699,
      image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600"
    },
 {
  id: 6,
  name: "Fashion Collection",
  price: 999,
  image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
}
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Our Collection</h1>

      <div className="row">
        {products.map((item) => (
          <div className="col-md-4 col-sm-6 mb-4" key={item.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={item.image}
                alt={item.name}
                className="card-img-top"
                style={{
                  height: "350px",
                  objectFit: "cover"
                }}
              />

              <div className="card-body text-center">
                <h5>{item.name}</h5>
                <p className="fw-bold">₹{item.price}</p>

                <Link
                  to={`/catalog/product/${item.id}`}
                  className="btn btn-dark"
                >
                  View Product
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalog;
