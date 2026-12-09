"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "react-modal-video/css/modal-video.min.css";

import HeroBg1 from "../../../../public/images/metro_agency_hero_1788191381646.jpg";
import HeroBg2 from "../../../../public/images/local_seo_growth_1788191403673.jpg";
import HeroBg3 from "../../../../public/images/paid_ads_roas_1788191423627.jpg";
import ModalVideo from "react-modal-video";
import ParticleNetwork from "./ParticleNetwork";

const heroBackgrounds = [HeroBg3, HeroBg2, HeroBg1];

export default function Sliders() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <section className="hero-area">
        <Swiper
          pagination={{ clickable: true }}
          loop
          autoplay={{ delay: 6000 }}
          modules={[Autoplay, Pagination]}
          className="hero-slider"
        >
          {heroBackgrounds.map((background, index) => (
            <SwiperSlide
              className="single-slider"
              key={background.src}
              style={{
                position: "relative",
                minHeight: "600px",
                paddingTop: "120px",
                paddingBottom: "80px",
                overflow: "hidden",
              }}
            >
              <Image
                src={background}
                alt=""
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : "lazy"}
                sizes="100vw"
                style={{ objectFit: "cover", objectPosition: "center center", zIndex: 0 }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.6))",
                  zIndex: 1,
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <ParticleNetwork />
        <div
          className="hero-static-content"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "flex-start",
            paddingTop: "clamp(100px, 19vh, 170px)",
            boxSizing: "border-box",
            zIndex: 2,
            pointerEvents: "none",
          }}
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-8 col-md-10 col-12">
                <div className="hero-content" style={{ marginTop: 0, paddingTop: 0, pointerEvents: "auto" }}>
                  <h1 style={{ color: "#ffffff", fontWeight: "800", textShadow: "0 2px 10px rgba(0,0,0,0.5)", lineHeight: "1.2" }}>
                    AI-Powered Marketing for Canadian Businesses
                  </h1>
                  <p style={{ color: "#cbd5e1", fontSize: "17px", lineHeight: "1.6", marginTop: "16px", marginBottom: "28px" }}>
                    Metro Valley Digital is a Canada-based growth agency offering local SEO, Google Business Profile optimization, AI search (GEO), social media marketing, paid ads, and custom web development. We help businesses get found online, attract more customers, and turn digital marketing into measurable results.
                  </p>
                  <div className="button d-flex flex-wrap align-items-center gap-3">
                    <a
                      href="/contact"
                      className="theme-btn"
                      style={{ boxShadow: "0 4px 15px rgba(var(--primary-color-rgb), 0.4)" }}
                    >
                      Claim Free 30-Min Growth Audit
                    </a>
                    <a
                      href="/service"
                      className="btn btn-outline-light px-4 py-2"
                      style={{ borderRadius: "6px", fontWeight: "600", fontSize: "15px", height: "48px", display: "inline-flex", alignItems: "center" }}
                    >
                      Explore Services
                    </a>
                    <div className="video-main ms-2">
                      <div className="promo-video">
                        <div className="waves-block">
                          <div className="waves wave-1"></div>
                          <div className="waves wave-2"></div>
                          <div className="waves wave-3"></div>
                        </div>
                      </div>
                      <button
                        className="video video-popup mfp-iframe"
                        onClick={() => setOpen(true)}
                        aria-label="Play Agency Video"
                      >
                        <i className="fa fa-play"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="4PyESvrIv30"
        onClose={() => setOpen(false)}
      />
    </>
  );
}
