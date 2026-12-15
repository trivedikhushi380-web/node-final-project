
import React from "react";
import { Link } from "react-router-dom";

function CollectionCard({ item }) {
  if (!item) return null;

  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={item.image}
        alt={item.name}
        className="card-img-top"
        style={{ height: "300px", objectFit: "cover" }}
      />

      <div className="card-body text-center">
        <h5>{item.name}</h5>
        <p>₹{item.price}</p>

        <Link
          to={`/catalog/product/${item.id}`}
          className="btn btn-dark"
        >
          View Product
        </Link>
      </div>
    </div>
  );
}

export default CollectionCard;
