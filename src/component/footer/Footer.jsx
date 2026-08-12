import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer bg-dark text-white pt-5 pb-3 border-top border-secondary border-opacity-25">
      <div className="container">
        <div className="row g-4 justify-content-between">
          <div className="col-lg-3 col-md-6">
            <Link
              to="/"
              className="d-flex align-items-center gap-2 mb-3 text-decoration-none"
            >
              <div className="logo-box bg-orange rounded-3 d-flex align-items-center justify-content-center text-white fw-bold fs-4">
                ع
              </div>
              <h4 className="fw-bold mb-0 text-white">عدسة</h4>
            </Link>
            <p className="text-secondary small lh-lg mb-4">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
              ونشائح عملية لتطوير مهاراتكم.
            </p>
            <div className="d-flex align-items-center gap-2">
              <a href="#" className="social-icon">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3 section-title">استكشف</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <Link to="/" className="footer-link">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/blog" className="footer-link">
                  المدونة
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3 section-title">التصنيفات</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <a href="#" className="footer-link">
                  إضاءة
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  بورتريه
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  مناظر طبيعية
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  تقنيات
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3 section-title">ابقى على اطلاع</h5>
            <p className="text-secondary small mb-3">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control footer-input text-white border-0 py-2 px-3 rounded-3"
                  placeholder="أدخل بريدك الإلكتروني"
                />
              </div>
              <button
                type="submit"
                className="btn btn-orange w-100 py-2 rounded-pill fw-bold text-white"
              >
                اشترك
              </button>
            </form>
          </div>
        </div>

        <div className="border-top border-secondary border-opacity-25 mt-5 pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small text-secondary">
          <div>
            © 2026 عدسة. صنع بكل <span className="text-orange">🧡</span> جميع
            الحقوق محفوظة.
          </div>
          <div className="d-flex gap-4">
            <a href="#" className="footer-link">
              سياسة الخصوصية
            </a>
            <a href="#" className="footer-link">
              شروط الخدمة
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
