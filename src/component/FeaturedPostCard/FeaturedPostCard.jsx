import React from "react";
import { Link } from "react-router-dom";

export default function FeaturedPostCard({ post }) {
  return (
    
    <div className="card featured-post-card text-white rounded-5  overflow-hidden mb-4 w-100">
      <div className="row g-0 align-items-stretch">
        
    
        <div className="col-12 col-lg-6 position-relative overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-100 object-fit-cover card-img-custom"
          />
          {post.featured && (
            <span className="badge bg-orange position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill d-flex align-items-center gap-1 shadow-sm">
              ★ مميز
            </span>
          )}
        </div>

        <div className="col-12 col-lg-6 p-3 p-sm-4 p-md-5 d-flex flex-column justify-content-between">
          <div>
            <div className="d-flex align-items-center gap-2 gap-sm-3 mb-3 flex-wrap">
              <span className="badge category-badge px-3 py-2 rounded-pill fw-normal">
                {post.category}
              </span>
              <small className="text-secondary d-flex align-items-center gap-1">
                <i className="fa-regular fa-clock"></i> {post.readTime}
              </small>
            </div>

            <h3 className="fw-bold title lh-base mb-3 fs-4 fs-md-3 ">
              {post.title}
            </h3>

            <p className="text-secondary small mb-4 lh-lg">{post.excerpt}</p>
          </div>

          <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary border-opacity-10 flex-wrap gap-2">
            <div className="d-flex align-items-center gap-2 gap-sm-3">
              <div className="position-relative">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="rounded-circle author-avatar object-fit-cover"
                />
                <span className="online-dot position-absolute bottom-0 start-0 translate-middle p-1 bg-orange border border-dark rounded-circle"></span>
              </div>
              <div>
                <h6 className="fw-bold mb-0 text-white small">
                  {post.author.name}
                </h6>
                <small className="text-secondary extra-small d-block">
                  {post.date}
                </small>
              </div>
            </div>

            <Link
              to={`/blog/${post.slug}`}
              className="text-orange text-decoration-none fw-bold small d-flex align-items-center gap-2 read-more-link"
            >
              <span className="left_read">اقرأ المقال </span> <i className="fa-solid fa-arrow-left"></i>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}