import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import blogData from "../../../posts.json";
import FeaturedPosts from '../FeaturedPosts/FeaturedPosts.jsx';

export default function BlogDetails() {
  const { slug } = useParams();
  const [activeSection, setActiveSection] = useState("sec-2");

  const post = blogData.posts.find((p) => p.slug === slug);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!post) {
    return (
      <div className="blog-details-wrapper min-vh-100 d-flex align-items-center justify-content-center text-white">
        <div className="text-center py-5">
          <h2>المقال غير موجود!</h2>
          <Link to="/blog" className="btn btn-orange mt-3">العودة للمدونة</Link>
        </div>
      </div>
    );
  }

  const tableOfContents = post.toc || [
    { id: "sec-1", title: "المعدات الأساسية" },
    { id: "sec-2", title: "توقيت التصوير" },
    { id: "sec-3", title: "التكوين الفني" },
    { id: "sec-4", title: "إعدادات الكاميرا" },
    { id: "sec-5", title: "المعالجة اللاحقة" },
    { id: "sec-6", title: "الخلاصة" },
  ];

  return (
    <div className="blog-details-wrapper min-vh-100 pb-5">
      
      <div className="hero-header position-relative py-5 mb-5">
        
        <img 
          src={post.image} 
          alt={post.title} 
          className="hero-bg-img position-absolute top-0 start-0 w-100 h-100 object-fit-cover" 
        />
        <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="container position-relative z-1">
          <div className="d-flex flex-column align-items-start text-end">
            
            <div className="hero-breadcrumb d-inline-flex align-items-center gap-2 mb-4 px-3 py-1 rounded-pill">
              <Link to="/" className="breadcrumb-link">
                <i className="fa-solid fa-house"></i>
              </Link>
              <span className="text-white-50">&lt;</span>
              <Link to="/blog" className="breadcrumb-link">
                المدونة
              </Link>
              <span className="text-white-50">&lt;</span>
              <span className="text-orange">{post.category}</span>
            </div>

            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="badge bg-orange px-3 py-2 rounded-3 fs-6 fw-normal">
                {post.category}
              </span>
              <div className="text-white-50 small d-flex align-items-center gap-2">
                <i className="fa-regular fa-calendar"></i>
                <span>{post.date}</span>
                <span className="mx-1">•</span>
                <i className="fa-regular fa-clock"></i>
                <span>{post.readTime}</span>
              </div>
            </div>

            <h1 className="hero-title fw-bold display-5 mb-4 text-white lh-base">
              {post.title}
            </h1>

            <div className="hero-author-card d-inline-flex align-items-center gap-3 p-2 px-3 rounded-4">
              <div className="text-end">
                <h6 className="m-0 text-white fw-bold">{post.author?.name}</h6>
                <small className="text-white-50">{post.author?.role }</small>
              </div>
              <img
                src={post.author?.avatar}
                alt={post.author?.name}
                className="rounded-circle object-fit-cover author-avatar-sm"
              />
            </div>

          </div>
        </div>
      </div>

      <div className="container">
        <div className="row g-4">
          
          <div className="col-lg-8">
            
            <div className="quote-box p-4 rounded-4 mb-5">
              <p className="m-0 fs-5 fst-italic">
                "{post.excerpt}"
              </p>
            </div>

            <div className="article-body d-flex flex-column gap-5 text-white-50">
              {tableOfContents.map((section) => (
                <section key={section.id} id={section.id} className="article-section">
                  <h3 className="section-title text-white fw-bold mb-3 d-flex align-items-center justify-content-start gap-3">
                    <div className="camera-icon-wrapper">
                      <i className="fa-solid fa-camera"></i>
                    </div>
                    <span>{section.title}</span>
                  </h3>
                  <p className="lh-lg m-0">
                    حامل ثلاثي قوي ضروري للحصول على صور حادة. عدسة واسعة الزاوية (35mm-16) مثالية لالتقاط المشاهد الواسعة. فلاتر ND و Polarizer ستفتح لك آفاقاً إبداعية جديدة.
                  </p>
                </section>
              ))}

              <div className="tags-box p-3 rounded-4 border border-secondary border-opacity-25 d-flex align-items-center justify-content-between mt-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="tag-badge">#طبيعة</span>
                  <span className="tag-badge">#تصوير_خارجي</span>
                  <span className="tag-badge tag-orange">#مناظر_طبيعية</span>
                </div>
                <div className="d-flex align-items-center gap-2 text-white fw-bold">
                  <span>الوسوم</span>
                  <div className="section-header-icon">
                    <i className="fa-solid fa-tag"></i>
                  </div>
                </div>
              </div>

              <div className="share-box p-3 rounded-4 border border-secondary border-opacity-25 d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                  <button className="btn social-btn link-btn" title="نسخ الرابط">
                    <i className="fa-solid fa-link"></i>
                  </button>
                  <button className="btn social-btn whatsapp-btn" title="واتساب">
                    <i className="fa-brands fa-whatsapp"></i>
                  </button>
                  <button className="btn social-btn linkedin-btn" title="لينكد إن">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </button>
                  <button className="btn social-btn twitter-btn" title="تويتر / X">
                    <i className="fa-brands fa-x-twitter"></i>
                  </button>
                </div>
                <div className="d-flex align-items-center gap-2 text-white fw-bold">
                  <span>شارك المقال</span>
                  <div className="section-header-icon">
                    <i className="fa-solid fa-share-nodes"></i>
                  </div>
                </div>
              </div>

              <div className="author-big-card p-4 rounded-4 border border-secondary border-opacity-25 d-flex align-items-center justify-content-between gap-4">
                <div className="text-end">
                  <small className="text-orange fw-bold d-block mb-1">كاتب المقال</small>
                  <h4 className="text-white fw-bold mb-1">{post.author?.name }</h4>
                  <small className="text-white-50 d-block mb-2">{post.author?.role }</small>
                  <p className="text-white-50 small m-0">
                    مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                  </p>
                </div>
                <img
                  src={post.author?.avatar}
                  alt={post.author?.name}
                  className="author-avatar-lg object-fit-cover border border-orange flex-shrink-0"
                />
              </div>

            </div>

          </div>

          <div className="col-lg-4">
            <div className="sticky-sidebar d-flex flex-column gap-4">
              
              <div className="sidebar-card p-4 rounded-4 border border-secondary border-opacity-25">
                <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary border-opacity-25">
                  <div className="toc-header-icon">
                    <i className="fa-solid fa-list-ul"></i>
                  </div>
                  <h5 className="m-0 text-white fw-bold">محتويات المقال</h5>
                </div>

                <div className="toc-list d-flex flex-column gap-2">
                  {tableOfContents.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`toc-item btn border-0 p-2 px-3 rounded-3 d-flex align-items-center justify-content-between w-100 ${
                        activeSection === item.id ? "active" : ""
                      }`}
                    >
                      <span className="toc-number badge rounded-2">
                        {index + 1}
                      </span>
                      <span className="toc-title fw-medium">{item.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="row g-3">
                <div className="col-6">
                  <div className="stat-box p-3 rounded-4 border border-secondary border-opacity-25 text-center d-flex flex-column align-items-center justify-content-center">
                    <i className="fa-regular fa-clock text-orange fs-4 mb-2 d-block iconSpecialColor"></i>
                    <h6 className="text-white fw-bold mb-1">{post.readTime}</h6>
                    <small className="text-white-50 extra-small">وقت القراءة</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="stat-box p-3 rounded-4 border border-secondary border-opacity-25 text-center d-flex flex-column align-items-center justify-content-center">
                    <i className="fa-regular fa-calendar text-orange fs-4 mb-2 d-block iconSpecialColor"></i>
                    <h6 className="text-white fw-bold mb-1">{post.date}</h6>
                    <small className="text-white-50 extra-small">تاريخ النشر</small>
                  </div>
                </div>
              </div>

              <div className="newsletter-card p-4 rounded-4 text-center border border-secondary border-opacity-25 ">
                <div className="newsletter-icon mx-auto mb-3">
                  <i className="fa-regular fa-envelope fs-4"></i>
                </div>
                <h5 className="text-white fw-bold mb-2">لا تفوّت جديدنا</h5>
                <p className="text-white-50 small mb-4">اشترك للحصول على أحدث المقالات</p>
                <button className="btn btn-orange w-100 py-2 rounded-3 fw-bold">تصفح المزيد</button>
              </div>

            </div>
          </div>

        </div>
      </div>
<hr class="custom-divider" />
      <section className="sectionFourHome py-5 mt-5">
        <div className="container">
          
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end gap-3 mb-5">
            
            <div className="d-flex flex-column align-items-start text-start">
              <div className="d-inline-flex align-items-center gap-2 bg-dark bg-opacity-75 border border-secondary border-opacity-50 rounded-pill px-3 py-1 mb-3">
                <span className="badge-dot"></span>
                <span className="badge-dot orange"></span>
                <small className="color_small fw-medium">الأحدث</small>
              </div>

              <h2 className="specialFs fw-bold text-white mb-2">
                أحدث المقالات
              </h2>

              <p className="text-white-50 fs-6 m-0">محتوى جديد طازج من المطبعة</p>
            </div>

            <div className="btnContainer">
              <Link 
                to="/blog" 
                className="view-all-link fw-bold d-inline-flex align-items-center gap-2 fs-6"
              >
                <span>عرض جميع المقالات</span>
                <i className="fa-solid fa-arrow-left arrow-icon"></i>
              </Link>
            </div>

          </div>

          <FeaturedPosts posts={blogData.posts} />
        </div>
      </section>

    </div>
  );
}