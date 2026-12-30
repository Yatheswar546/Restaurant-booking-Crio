import React from "react";
import "./BlogCard.css";

import blogImage from "../../../assets/dining-blog.jpg";

function BlogCard({ title, description, date }) {
  return (
    <article className="blog-card">
      <div className="blog-image-container">
        <img
          src={blogImage}
          alt="Restaurant dining experience"
          className="blog-card-image"
        />
      </div>

      <div className="blog-card-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <span className="blog-date">{date}</span>
      </div>
    </article>
  );
}

export default BlogCard;
