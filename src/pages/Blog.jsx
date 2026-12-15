
import React from "react";

function Blog() {
  const blogs = [
  {
  title: "Latest Fashion Trends",
  image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700",
  description: "Discover the latest fashion styles."
},,
    {
      title: "Summer Collection",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700",
      description: "Explore beautiful summer outfits."
    },
    {
      title: "Fashion Styling Tips",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
      description: "Learn how to style your outfits."
    }
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Our Fashion Blog</h1>

      <div className="row">
        {blogs.map((blog, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <img
                src={blog.image}
                alt={blog.title}
                style={{ height: "280px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h4>{blog.title}</h4>
                <p>{blog.description}</p>
                <button className="btn btn-dark">
                  Read More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
