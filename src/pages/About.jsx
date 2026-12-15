
import React from "react";

function About() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">About Our Store</h1>

      <div className="row align-items-center">
        <div className="col-md-6 mb-4">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Our Fashion Store"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2>Who We Are</h2>
          <p>
            Welcome to our fashion store. We provide stylish
            and quality fashion products for everyone.
          </p>

          <p>
            Our mission is to make online shopping easy,
            enjoyable and affordable.
          </p>

          <h4>Our Mission</h4>
          <p>
            To bring the latest fashion trends to our customers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
