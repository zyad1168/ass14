import React, { useState } from "react";
import { Link } from "react-router-dom";
import FeaturedPostCard from "../FeaturedPostCard/FeaturedPostCard.jsx";
import blogData from "../../../posts.json"; 

export default function Blog({ posts = blogData.posts }) {
 
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("جميع المقالات");
  const [viewMode, setViewMode] = useState("grid"); 
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  const categories = ["جميع المقالات", ...new Set(posts.map((post) => post.category))];

  
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "جميع المقالات" || post.category === selectedCategory;
    
    const matchesSearch =
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // 4. الـ Pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage) || 1;
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 300, behavior: "smooth" });
    }
  };

  return (
    <>
    
      <section className="blogHeaderSection text-center">
        <div className="container">
          <div className="d-inline-flex align-items-center gap-2 bg-dark bg-opacity-75 border border-secondary border-opacity-50 rounded-pill px-3 py-1 mb-3">
            <span className="badge-dot orange"></span>
            <i className="fa-regular fa-newspaper text-white-50 fs-6"></i>
            <small className="color_small fw-medium">مدونتنا</small>
          </div>

          <h1 className="fw-bold text-white display-4 mb-3">
            استكشف <span className="text-orange">مقالاتنا</span>
          </h1>

          <p className="text-white-50 fs-5 mx-auto" >
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      {/* ==========================================
          2. MAIN CONTENT
         ========================================== */}
      <div className="blog-page-container py-5 text-white" dir="rtl">
        <div className="container">

          {/* Search Bar & Categories */}
          <div className="d-flex flex-column flex-lg-row align-items-center justify-content-between gap-3 mb-4">
            
            <div className="search-box position-relative w-100 max-w-sm">
              <i className="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary"></i>
              <input
                type="text"
                className="form-control bg-dark border-secondary border-opacity-25 text-white ps-5 py-2 rounded-3"
                placeholder="ابحث في المقالات..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="categories-wrapper d-flex align-items-center gap-2 overflow-x-auto w-100 pb-2 pb-lg-0 justify-content-start justify-content-lg-end">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`btn category-btn rounded-3 px-3 py-2 text-nowrap transition-all ${
                    selectedCategory === cat
                      ? "btn-orange active"
                      : "btn-dark border border-secondary border-opacity-25 text-white-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* View Toggle Bar */}
          <div className="d-flex justify-content-between align-items-center border-top border-secondary border-opacity-10 pt-4 mb-4">
            
            <div className="view-toggle-btns d-flex align-items-center gap-2 bg-dark p-1 rounded-3 border border-secondary border-opacity-25">
              <button
                onClick={() => setViewMode("grid")}
                className={`btn btn-sm text-white border-0 ${viewMode === "grid" ? "bg-orange" : ""}`}
                title="عرض شبكي"
              >
                <i className="fa-solid fa-border-all fs-6"></i>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`btn btn-sm text-white border-0 ${viewMode === "list" ? "bg-orange" : ""}`}
                title="عرض قائمة"
              >
                <i className="fa-solid fa-list fs-6"></i>
              </button>
            </div>

            <span className="text-white-50 small">
              عرض <strong className="text-white">{filteredPosts.length}</strong> مقالات
            </span>

          </div>

          {/* Posts Display */}
          {currentPosts.length > 0 ? (
            viewMode === "grid" ? (
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
                {currentPosts.map((post) => (
                  <div className="col" key={post.id}>
                    <div className="article-card h-100 rounded-4 overflow-hidden d-flex flex-column position-relative bg-dark border border-secondary border-opacity-25">
                      
                      <div className="card-img-wrapper position-relative overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-100 object-fit-cover"
                          height="220"
                        />
                        <span className="category-badge position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill fw-medium small text-white bg-black bg-opacity-75">
                          {post.category}
                        </span>
                      </div>

                      <div className="card-body p-4 d-flex flex-column justify-content-between flex-grow-1">
                        <div>
                          <div className="article-meta d-flex align-items-center gap-2 mb-3 text-white-50 small">
                            <i className="fa-regular fa-clock"></i>
                            <span>{post.readTime}</span>
                            <span>•</span>
                            <span>{post.date}</span>
                          </div>

                          <h3 className="article-title fw-bold fs-5 mb-3 text-white">
                            {post.title}
                          </h3>
                          <p className="article-desc text-white-50 small lh-base mb-4">
                            {post.excerpt}
                          </p>
                        </div>

                        <hr className="border-secondary opacity-25 my-3" />

                        <div className="card-footer-box d-flex justify-content-between align-items-center pt-1">
                          <Link
                            to={`/blog/${post.slug}`}
                            className="arrow-btn rounded-circle border-0 d-flex align-items-center justify-content-center text-decoration-none"
                          >
                            <i className="fa-solid fa-chevron-left"></i>
                          </Link>

                          <div className="author-info d-flex align-items-center gap-3 text-end">
                            <div>
                              <h6 className="author-name text-white fw-bold m-0 small">
                                {post.author?.name}
                              </h6>
                              <small className="author-role text-white-50">
                                {post.author?.role}
                              </small>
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
            ) : (
              <div className="d-flex flex-column gap-4 mb-5">
                {currentPosts.map((post) => (
                  <FeaturedPostCard key={post.id} post={post} />
                ))}
              </div>
            )
          ) : (
            <div className="text-center py-5 my-5">
              <i className="fa-solid fa-magnifying-glass fs-1 text-secondary mb-3"></i>
              <h4 className="text-white mb-2">لا توجد مقالات تطابق بحثك</h4>
              <p className="text-white-50">جرب البحث بكلمات أخرى أو اختر تصنيف مختلف.</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination-wrapper d-flex flex-column align-items-center gap-3 pt-4">
              <div className="d-flex align-items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="btn btn-dark border border-secondary border-opacity-25 rounded-3 px-3 py-2 text-white"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                  <button
                    key={number}
                    onClick={() => handlePageChange(number)}
                    className={`btn rounded-3 px-3 py-2 fw-bold transition-all ${
                      currentPage === number
                        ? "btn-orange"
                        : "btn-dark border border-secondary border-opacity-25 text-white-50"
                    }`}
                  >
                    {number}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="btn btn-dark border border-secondary border-opacity-25 rounded-3 px-3 py-2 text-white"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
              </div>

              <span className="text-white-50 extra-small">
                صفحة {currentPage} من {totalPages}
              </span>
            </div>
          )}

        </div>
      </div>
    </>
  );
}