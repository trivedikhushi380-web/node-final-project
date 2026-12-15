
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function CatalogData() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Product Not Found</h2>
        <Link to="/catalog" className="btn btn-dark">
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h1>{product.name}</h1>
          <p>Category: {product.category}</p>
          <h2>₹{product.price}</h2>
          <p>High quality fashion product.</p>

          <button className="btn btn-dark me-2">
            Add to Cart
          </button>

          <Link to="/catalog" className="btn btn-outline-dark">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CatalogData;
