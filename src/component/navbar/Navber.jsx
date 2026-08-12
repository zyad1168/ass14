import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/logo-GdqARQRt.png";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top py-3 border-bottom border-secondary border-opacity-25">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={logo} alt="عدسة" className="logo" width="45" height="45" />
          <div className="lh-sm">
            <h5 className="mb-0 fw-bold text-white">عدسة</h5>
            <small className="text-warning fs-6">
              عالم التصوير الفوتوغرافي
            </small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <div className="mx-auto my-2 my-lg-0">
            <ul className="navbar-nav bg-black bg-opacity-50 px-3 py-2 rounded-pill border border-secondary border-opacity-25 gap-1">
              <li className="nav-item">
                <NavLink className="nav-link px-4 rounded-pill" to="/">
                  الرئيسية
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-4 rounded-pill" to="/blog">
                  المدونة
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-4 rounded-pill" to="/about">
                  من نحن
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="d-flex align-items-center gap-3">
            <button className="btn glass fs-5 rounded-circle" type="button">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>

            <Link
              to="/blog"
              className="btn special rounded-pill px-4 py-2 fw-bold text-white"
            >
              ابدأ القراءة
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
