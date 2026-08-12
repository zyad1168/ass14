import React from "react";
import { Link } from "react-router-dom";

export default function FeaturedPosts({ posts = [] }) {
  // أخذ أول 3 مقالات فقط من الـ posts المبعوثة
  const postsToShow = posts.slice(0, 3);

  return (
    <div className="container my-5">
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {postsToShow.map((post) => (
          <div className="col" key={post.id}>
            <div className="article-card h-100 rounded-4 overflow-hidden d-flex flex-column position-relative">
              
              {/* صورة المقال وبادج التصنيف */}
              <div className="card-img-wrapper position-relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-100 object-fit-cover" 
                  height="220"
                />
                <span className="category-badge position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill fw-medium small text-white">
                  {post.category}
                </span>
              </div>

              {/* تفاصيل المقال */}
              <div className="card-body p-4 d-flex flex-column justify-content-between flex-grow-1">
                <div>
                  {/* أوقات القراءة والتاريخ */}
                  <div className="article-meta d-flex align-items-center gap-2 mb-3 text-white-50 small">
                    <i className="fa-regular fa-clock"></i>
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  {/* العنوان والوصف */}
                  <h3 className="article-title fw-bold fs-5 mb-3">
                    {post.title}
                  </h3>
                  <p className="article-desc text-white-50 small lh-base mb-4">
                    {post.excerpt}
                  </p>
                </div>

                <hr className="border-secondary opacity-25 my-3" />

                {/* الفوتر: الكاتب والزرار مع Link التوجيه */}
                <div className="card-footer-box d-flex justify-content-between align-items-center pt-1">
                  
                  {/* زرار السهم مع رابط المقال */}
                  <Link 
                    to={`/blog/${post.slug}`} 
                    className="arrow-btn rounded-circle border-0 d-flex align-items-center justify-content-center text-decoration-none"
                  >
                    <i className="fa-solid fa-chevron-left"></i>
                  </Link>

                  {/* تفاصيل الكاتب */}
                  <div className="author-info d-flex align-items-center gap-3 text-end">
                    <div>
                      <h6 className="author-name text-white fw-bold m-0 small">{post.author?.name}</h6>
                      <small className="author-role text-white-50">{post.author?.role}</small>
                    </div>
                    <img 
                      src={post.author?.avatar} 
                      alt={post.author?.name} 
                      className="author-avatar rounded-circle object-fit-cover"
                      width="42"
                      height="42"
                    />
                  </div>

                </div>

              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}