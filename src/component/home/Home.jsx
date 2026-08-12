import React from "react";
import { Link } from "react-router-dom";
import postsData from "../../../posts.json";
import FeaturedPostCard from "../FeaturedPostCard/FeaturedPostCard.jsx";
import FeaturedPosts from '../FeaturedPosts/FeaturedPosts.jsx';

import avatar1 from "../../assets/images/Avatar1.jpg";
import avatar2 from "../../assets/images/Avatar2.jpg";
import avatar3 from "../../assets/images/Avatar3.jpg";


export default function Home() {
  return (
    <>
      {/* Section One: Hero */}
      <section className="sectionOneHome text-white text-center d-flex align-items-center justify-content-center min-vh-100 position-relative py-5">
        <div className="container position-relative z-2">
          <div className="d-inline-flex align-items-center gap-2 bg-dark bg-opacity-75 border border-secondary border-opacity-50 rounded-pill px-3 py-1 mb-4">
            <span className="badge-dot"></span>
            <span className="badge-dot orange"></span>
            <small className="text-secondary fw-medium">
              مرحباً بك في عدسة
            </small>
          </div>

          <h1 className="display-3 fw-bold mb-3">
            اكتشف فن <br />
            <span className="text-white">التصوير الفوتوغرافي</span>
          </h1>

          <p className="text-secondary lead mx-auto mb-4 custom-desc">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="d-flex align-items-center justify-content-center gap-3 mb-5">
            <Link
              to="/blog"
              className="btn btn-orange rounded-pill px-4 py-2 fw-bold text-white d-flex align-items-center gap-2"
            >
              استكشف المقالات <i className="fa-solid fa-arrow-left small"></i>
            </Link>
            <a
              href="#about"
              className="btn btn-outline-secondary text-white rounded-pill px-4 py-2 fw-bold d-flex align-items-center gap-2"
            >
              <i className="fa-regular fa-circle-question"></i> اعرف المزيد
            </a>
          </div>

          <div className="row g-3 justify-content-center mx-auto stats-container">
            <div className="col-lg-3 col-6">
              <div className="stat-card p-4 rounded-4 bg-dark bg-opacity-50 border border-secondary border-opacity-25 d-flex flex-column align-items-center justify-content-center text-center">
                <i className="fa-regular fa-newspaper text-orange fs-3 mb-2"></i>
                <h3 className="fw-bold text-orange mb-1">50+</h3>
                <small className="text-secondary fs-6">مقالة</small>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="stat-card p-4 rounded-4 bg-dark bg-opacity-50 border border-secondary border-opacity-25 d-flex flex-column align-items-center justify-content-center text-center">
                <i className="fa-solid fa-users text-orange fs-3 mb-2"></i>
                <h3 className="fw-bold text-orange mb-1">10ألف+</h3>
                <small className="text-secondary fs-6">قارئ</small>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="stat-card p-4 rounded-4 bg-dark bg-opacity-50 border border-secondary border-opacity-25 d-flex flex-column align-items-center justify-content-center text-center">
                <i className="fa-regular fa-folder text-orange fs-3 mb-2"></i>
                <h3 className="fw-bold text-orange mb-1">4</h3>
                <small className="text-secondary fs-6">تصنيفات</small>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="stat-card p-4 rounded-4 bg-dark bg-opacity-50 border border-secondary border-opacity-25 d-flex flex-column align-items-center justify-content-center text-center">
                <i className="fa-solid fa-pen-nib text-orange fs-3 mb-2"></i>
                <h3 className="fw-bold text-orange mb-1">6</h3>
                <small className="text-secondary fs-6">كاتب</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Two: Featured Posts */}
      <section className="sectionTwoHome d-flex flex-column justify-content-center align-items-center py-5">
       <div className="contentRight d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end w-100 mb-4 mx-auto" style={{ maxWidth: "1000px" }}>
  
  {/* الجزء الأيمن: البادج والعنوان والوصف */}
  <div className="d-flex flex-column align-items-start text-start mb-3 mb-md-0">
    <div className="d-inline-flex align-items-center gap-2 bg-dark bg-opacity-75 border border-secondary border-opacity-50 rounded-pill px-3 py-1 mb-3">
      <span className="badge-dot"></span>
      <span className="badge-dot orange"></span>
      <small className="color_small fw-medium">مميز</small>
    </div>

    <div className="selected mb-1">
      <h2 className="specialFs fw-bold text-white m-0">
        مقالات مختارة
      </h2>
    </div>

    <p className="text-white-50 fs-5 m-0">
      محتوى منتقى لبدء رحلة تعلمك
    </p>
  </div>

  {/* الجزء الأيسر: الزرار محاذي لآخر سطر */}
  <div className="btnContainer">
    <Link 
      to="/blog" 
      className="btn btn-view-all text-white fw-bold d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2 text-decoration-none"
    >
      <span>عرض الكل</span>
      <i className="fa-solid fa-chevron-left btn-arrow"></i>
    </Link>
  </div>

</div>

        <div className="py-5 overflow-hidden w-100">
          <div className="container d-flex flex-column align-items-center">
            <div className="w-100" style={{ maxWidth: "1000px" }}>
              {postsData.posts
                ?.filter((post) => post.featured)
                .map((post) => (
                  <FeaturedPostCard key={post.id} post={post} />
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Three: Categories */}
      <section className="sectionThreeHome">
        <div className="colCont d-flex flex-column justify-content-center align-items-center py-5">
          <div className="d-inline-flex align-items-center gap-2 bg-dark bg-opacity-75 border border-secondary border-opacity-50 rounded-pill px-3 py-1 mb-4">
            <span className="badge-dot"></span>
            <span className="badge-dot orange"></span>
            <small className="color_small fw-medium">التصنيفات</small>
          </div>

          <div className="content d-flex flex-column justify-content-center align-items-center">
            <h2 className="text-white fs-1 fw-bolder">استكشف حسب الموضوع</h2>
            <p className="text-white-50">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>
        </div>

        <div className="categories-grid container my-5">
          <div className="row row-cols-1 row-cols-md-3 g-4">
            <div className="col">
              <div className="topic-card p-4 rounded-4 position-relative d-flex flex-column align-items-start">
                <div className="hover-arrow position-absolute rounded-circle d-flex align-items-center justify-content-center">
                  <i className="fa-solid fa-chevron-left"></i>
                </div>
                <div className="topic-icon-box mb-3 d-flex align-items-center justify-content-center rounded-3">
                  <i className="fa-solid fa-gear"></i>
                </div>
                <h4 className="fw-bold mb-1 fs-5 card-title-text">معدات</h4>
                <span className="small card-count-text">3 مقالة</span>
              </div>
            </div>

            <div className="col">
              <div className="topic-card p-4 rounded-4 position-relative d-flex flex-column align-items-start">
                <div className="hover-arrow position-absolute rounded-circle d-flex align-items-center justify-content-center">
                  <i className="fa-solid fa-chevron-left"></i>
                </div>
                <div className="topic-icon-box mb-3 d-flex align-items-center justify-content-center rounded-3">
                  <i className="fa-solid fa-sun"></i>
                </div>
                <h4 className="fw-bold mb-1 fs-5 card-title-text">إضاءة</h4>
                <span className="small card-count-text">3 مقالة</span>
              </div>
            </div>

            <div className="col">
              <div className="topic-card p-4 rounded-4 position-relative d-flex flex-column align-items-start">
                <div className="hover-arrow position-absolute rounded-circle d-flex align-items-center justify-content-center">
                  <i className="fa-solid fa-chevron-left"></i>
                </div>
                <div className="topic-icon-box mb-3 d-flex align-items-center justify-content-center rounded-3">
                  <i className="fa-solid fa-user"></i>
                </div>
                <h4 className="fw-bold mb-1 fs-5 card-title-text">بورتريه</h4>
                <span className="small card-count-text">3 مقالة</span>
              </div>
            </div>

            <div className="col">
              <div className="topic-card p-4 rounded-4 position-relative d-flex flex-column align-items-start">
                <div className="hover-arrow position-absolute rounded-circle d-flex align-items-center justify-content-center">
                  <i className="fa-solid fa-chevron-left"></i>
                </div>
                <div className="topic-icon-box mb-3 d-flex align-items-center justify-content-center rounded-3">
                  <i className="fa-solid fa-mountain"></i>
                </div>
                <h4 className="fw-bold mb-1 fs-5 card-title-text">
                  مناظر طبيعية
                </h4>
                <span className="small card-count-text">2 مقالة</span>
              </div>
            </div>

            <div className="col">
              <div className="topic-card p-4 rounded-4 position-relative d-flex flex-column align-items-start">
                <div className="hover-arrow position-absolute rounded-circle d-flex align-items-center justify-content-center">
                  <i className="fa-solid fa-chevron-left"></i>
                </div>
                <div className="topic-icon-box mb-3 d-flex align-items-center justify-content-center rounded-3">
                  <i className="fa-solid fa-sliders"></i>
                </div>
                <h4 className="fw-bold mb-1 fs-5 card-title-text">تقنيات</h4>
                <span className="small card-count-text">5 مقالة</span>
              </div>
            </div>

            <div className="col">
              <div className="topic-card p-4 rounded-4 position-relative d-flex flex-column align-items-start">
                <div className="hover-arrow position-absolute rounded-circle d-flex align-items-center justify-content-center">
                  <i className="fa-solid fa-chevron-left"></i>
                </div>
                <div className="topic-icon-box mb-3 d-flex align-items-center justify-content-center rounded-3">
                  <i className="fa-solid fa-camera"></i>
                </div>
                <h4 className="fw-bold mb-1 fs-5 card-title-text">تصوير</h4>
                <span className="small card-count-text">4 مقالة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Four: Latest Posts */}
      <section className="sectionFourHome py-5">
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

   
    <FeaturedPosts posts={postsData.posts} />
  </div>
</section>

      {/* Section Five*/}

<section className="sectionFiveHome py-5">
  <div className="container">
    <div className="newsletter-card text-center p-4 p-md-5 mx-auto">
      
      <div className="mail-icon-box mx-auto mb-4 d-flex align-items-center justify-content-center">
        <i className="fa-regular fa-envelope fs-3 text-white"></i>
      </div>

      <h2 className="fw-bold text-white mb-3 fs-1">
        اشترك في <span className="text-orange">نشرتنا الإخبارية</span>
      </h2>
      <p className="text-white-50 mb-4 fs-6">
        احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
      </p>

      <form  className="newsletter-form d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 max-w-lg mx-auto mb-4">
        
        <div className="input-wrapper w-100">
          <input 
            type="email" 
            className="form-control newsletter-input text-end text-white px-3 py-2" 
            placeholder="أدخل بريدك الإلكتروني"
            required
          />
        </div>

        <button type="submit" className="btn btn-subscribe fw-bold text-white px-4 py-2 text-nowrap">
          اشترك الآن
        </button>
      </form>

      <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 gap-md-3 text-white-50 extra-small fs-7">
        <div className="avatars-group d-flex align-items-center">
          <img src={avatar1} alt="subscriber" className="avatar-img" />
          <img src={avatar2} alt="subscriber" className="avatar-img" />
          <img src={avatar3} alt="subscriber" className="avatar-img" />
        </div>
        <span>انضم لـ <strong className="text-white">+10,000</strong> مصور</span>
        <span>•</span>
        <span>بدون إزعاج</span>
        <span>•</span>
        <span>إلغاء الاشتراك في أي وقت</span>
      </div>

    </div>
  </div>
</section>
    </>
  );
}