import Image from "next/image";
import Link from "next/link";

import AboutImg from "../../../../public/images/home/about/main-01.jpg";
import AboutImgSecondary from "../../../../public/images/home/about/secondary-01.jpg";

const FEATURES = [
  {
    icon: "fa fa-map-marker",
    title: "Local SEO & Google Maps Dominance",
    text: "Geo-targeted local signals, Google Business Profile velocity, citation networks, and on-page authority to capture high-intent inbound searchers.",
  },
  {
    icon: "fa fa-line-chart",
    title: "High-ROAS Multi-Channel Paid Ads",
    text: "Performance funnels across Meta, TikTok, and Google Ads backed by deep conversion rate optimization and rigorous creative iteration.",
  },
  {
    icon: "fa fa-code",
    title: "Next.js Engineering & AI Chatbots",
    text: "Bespoke web applications, cross-platform mobile apps, and automated AI chat agents connected directly to your CRM.",
  },
];

const TAGS = ["Local SEO", "Paid Ads", "Next.js", "AI Agents"];

export default function About() {
  return (
    <>
      {/* <!-- About Area --> */}
      <section className="about-area about-modern">
        <span className="am-glow am-glow--one" aria-hidden="true" />
        <span className="am-glow am-glow--two" aria-hidden="true" />
        <div className="container">
          <div className="row align-items-center g-5">
            {/* ---------- Visual collage ---------- */}
            <div
              className="col-lg-6 col-12 wow animate__fadeInLeft"
              data-wow-duration="1s"
            >
              <div className="am-visual">
                <span className="am-dots" aria-hidden="true" />

                <div className="am-main">
                  <Image
                    src={AboutImg}
                    alt="Metro Valley Digital Agency Team & Workspace"
                    sizes="(max-width: 991px) 90vw, 560px"
                    placeholder="blur"
                  />
                  <ul className="am-tags" aria-label="Core services">
                    {TAGS.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="am-second">
                  <Image
                    src={AboutImgSecondary}
                    alt="Local search rankings dashboard on Google Maps"
                    sizes="(max-width: 991px) 45vw, 300px"
                  />
                </div>

                {/* rotating ring badge */}
                <div className="am-badge" role="img" aria-label="185 plus number one Google ranks in Vancouver">
                  <svg className="am-badge__ring" viewBox="0 0 200 200" aria-hidden="true">
                    <defs>
                      <path id="am-ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                    </defs>
                    <text>
                      <textPath href="#am-ring-path" startOffset="0">
                        #1 GOOGLE RANKS • VANCOUVER • #1 GOOGLE RANKS • VANCOUVER •
                      </textPath>
                    </text>
                  </svg>
                  <div className="am-badge__core">
                    <strong>185+</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* ---------- Content ---------- */}
            <div
              className="col-lg-6 col-12 wow animate__fadeInRight"
              data-wow-duration="1.1s"
            >
              <div className="am-content">
                <span className="am-eyebrow">
                  <i className="fa fa-star" aria-hidden="true"></i>
                  About Metro Valley Digital
                </span>

                <h2 className="am-title">
                  Vancouver&apos;s Leading{" "}
                  <span>Growth Engine &amp; Software House</span>
                </h2>

                <p className="am-lead">
                  Metro Valley Digital provides high-level commercial growth
                  strategy and elite engineering based in Vancouver, BC,
                  Canada. We specialize in turning local search queries and
                  paid traffic into predictable, high-value client
                  acquisitions.
                </p>

                <div className="am-highlight">
                  We combine <b>#1 Local SEO</b>, <b>high-ROAS Paid Ads</b>, and
                  custom <b>Next.js &amp; AI agents</b> — turning local search
                  and paid traffic into measurable scale.
                </div>

                <div className="am-features">
                  {FEATURES.map((f, i) => (
                    <div className="am-feature" key={f.title}>
                      <span className="am-feature__num" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className="am-feature__icon">
                        <i className={f.icon} aria-hidden="true"></i>
                      </span>
                      <div className="am-feature__body">
                        <h3>{f.title}</h3>
                        <p>{f.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="about-theme-btn mt-4 pt-2 d-flex flex-wrap gap-3">
                  <Link href="/about-us" className="theme-btn">
                    Learn More About Our Team
                  </Link>
                  <Link
                    href="/contact"
                    className="btn btn-outline-light px-4 py-2"
                    style={{ borderRadius: "6px", fontWeight: "600", height: "48px", display: "inline-flex", alignItems: "center" }}
                  >
                    Get In Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- End About Area -->	 */}
    </>
  );
}
