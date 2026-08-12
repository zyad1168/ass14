import React from "react";
import { Link } from "react-router-dom";


export default function NotFound() {
  return (
    <div className="not-found-wrapper d-flex align-items-center justify-content-center min-vh-100 text-white dir-rtl">
      <div className="container d-flex flex-column align-items-center text-center py-5">
        
        <h1 className="error-404-title fw-black mb-3">404</h1>

        <div className="illustration-wrapper position-relative mb-4">
          <span className="dot top-dot"></span>

          <div className="circle-avatar d-flex align-items-center justify-content-center rounded-circle">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ff7a00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M16 16s-1.5-2-4-2-4 2-4 2"></path>
              <line x1="9" y1="9" x2="9.01" y2="9"></line>
              <line x1="15" y1="9" x2="15.01" y2="9"></line>
            </svg>
          </div>

          <span className="dot bottom-dot"></span>
        </div>

        <h2 className="error-heading fw-bold mb-3">عفواً! الصفحة غير موجودة</h2>
        <p className="error-desc text-white-50 mb-4 fs-6">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        <div className="d-flex align-items-center justify-content-center gap-3 mb-5">
          <Link to="/" className="btn btn-orange-fill px-4 py-2.5 rounded-pill d-inline-flex align-items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span>الذهاب للرئيسية</span>
          </Link>

          <Link to="/blog" className="btn btn-outline-custom px-4 py-2.5 rounded-pill d-inline-flex align-items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path>
              <path d="M18 14h-8"></path>
              <path d="M15 18h-5"></path>
            </svg>
            <span>تصفح المقالات</span>
          </Link>
        </div>

        <div className="divider-line w-100 my-4"></div>

        <div className="useful-links-section">
          <p className="text-secondary small mb-3">قد تجد هذه مفيدة:</p>
          <div className="d-flex align-items-center justify-content-center gap-3 fs-6">
            <Link to="/blog" className="link-orange text-decoration-none">المدونة</Link>
            <span className="dot-separator">•</span>
            <Link to="/about" className="link-orange text-decoration-none">من نحن</Link>
            <span className="dot-separator">•</span>
            <Link to="/privacy" className="link-orange text-decoration-none">الخصوصية</Link>
          </div>
        </div>

      </div>
    </div>
  );
}