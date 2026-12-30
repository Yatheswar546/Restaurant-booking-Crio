import React from "react";

import BlogCard from "./BlogCard";
import "./Blogs.css";

function Blogs() {
  const blogPosts = [
    {
      id: 1,
      title: "Discover Amazing Restaurants",
      description:
        "Explore wonderful restaurants and discover places for your next dining experience.",
      date: "Latest News"
    },
    {
      id: 2,
      title: "Experience Delicious Food",
      description:
        "Enjoy different cuisines and explore exciting food experiences at your favourite restaurants.",
      date: "Food & Lifestyle"
    },
    {
      id: 3,
      title: "Book Your Perfect Table",
      description:
        "Make your dining experience easier with convenient online restaurant reservations.",
      date: "Restaurant Guide"
    }
  ];

  return (
    <section className="blogs-section">
      <div className="blogs-container">
        <h2>Read Our Latest News</h2>

        <div className="blogs-grid">
          {blogPosts.map((blog) => (
            <BlogCard
              key={blog.id}
              title={blog.title}
              description={blog.description}
              date={blog.date}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blogs;
