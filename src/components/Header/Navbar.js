"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import AgencyLogo from "../AgencyLogo";
import MobileOffcanvas from "../MobileOffcanvas";
import { SERVICES_CATALOG } from "@/data/services";

// Group the real services catalog by its existing category field so the
// desktop mega menu always reflects the actual services on the site.
const SERVICE_MENU_GROUPS = SERVICES_CATALOG.reduce((groups, service) => {
  let group = groups.find((g) => g.category === service.category);
  if (!group) {
    group = { category: service.category, items: [] };
    groups.push(group);
  }
  group.items.push(service);
  return groups;
}, []);

export default function Navbar() {
  const pathname = usePathname();
  const isServicesPage = pathname === "/service" || pathname.startsWith("/service/");

  const [isSticky, setIsSticky] = useState(false);
  const [activeService, setActiveService] = useState(SERVICES_CATALOG[0]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* <!-- Header Start --> */}
      <header className={`header ${isSticky ? "sticky" : "header-transparent"}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <div className="header-inner-top">
                <div className="header-inner">
                  <div className="row align-items-center">
                    <div className="col-lg-3 col-md-4 col-8">
                      {/* <!-- Modern Agency Logo --> */}
                      <div
                        className="logo py-1"
                        style={{
                          backgroundColor: isSticky ? "#1e293b" : "transparent",
                          borderRadius: isSticky ? "8px" : undefined,
                          padding: isSticky ? "4px 8px" : undefined,
                          width: "fit-content",
                        }}
                      >
                        <AgencyLogo isLight={!isSticky} />
                      </div>
                    </div>
                    <div className="col-lg-9 col-md-8 col-4">
                      <div className="main-menu-top d-flex align-items-center justify-content-end">
                        <div className="main-menu">
                          <div className="navbar">
                            <div className="nav-item">
                              {/* <!-- Main-Menu --> */}
                              <ul className="nav-menu mobile-menu navigation">
                                <li>
                                  <Link
                                    className={` ${
                                      pathname === "/" ? "active" : ""
                                    }`}
                                    href="/"
                                  >
                                    Home
                                  </Link>
                                </li>
                                <li className="has-mega-menu">
                                  <Link
                                    className={isServicesPage ? "active" : ""}
                                    href="/service"
                                  >
                                    Services
                                    <i className="fa fa-angle-down"></i>
                                  </Link>

                                  {/* Desktop Services Mega Menu: image left, links right */}
                                  <div className="mega-menu">
                                    <div className="mega-menu-inner">
                                      <aside className="mega-menu-aside">
                                        <h3 className="mega-menu-title">Our Services</h3>
                                        <Link
                                          href={activeService.url || `/service/${activeService.slug}`}
                                          className="mega-menu-feature"
                                        >
                                          <span className="mega-menu-img">
                                            <Image
                                              key={activeService.slug}
                                              src={activeService.image}
                                              alt={activeService.shortTitle || activeService.title}
                                              fill
                                              sizes="240px"
                                              style={{ objectFit: "cover" }}
                                            />
                                          </span>
                                          <strong>{activeService.shortTitle || activeService.title}</strong>
                                        </Link>
                                        <Link href="/service" className="mega-menu-viewall">
                                          View all {SERVICES_CATALOG.length} services
                                          <i className="fa fa-long-arrow-right"></i>
                                        </Link>
                                      </aside>
                                      <div className="mega-menu-grid">
                                        {SERVICE_MENU_GROUPS.map((group) => (
                                          <div className="mega-menu-col" key={group.category}>
                                            <h4>{group.category}</h4>
                                            <ul className="mega-menu-list">
                                              {group.items.map((item) => (
                                                <li key={item.slug}>
                                                  <Link
                                                    href={item.url || `/service/${item.slug}`}
                                                    onMouseEnter={() => setActiveService(item)}
                                                    onFocus={() => setActiveService(item)}
                                                  >
                                                    {item.shortTitle || item.title}
                                                    <i className="fa fa-angle-right mega-menu-arrow"></i>
                                                  </Link>
                                                </li>
                                            ))}
                                          </ul>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                              </div>
                                </li>
                                <li>
                                  <Link
                                    className={` ${
                                      pathname === "/portfolio"
                                        ? "active"
                                        : ""
                                    }`}
                                    href="/portfolio"
                                  >
                                    Portfolio
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    className={` ${
                                      pathname.startsWith("/service-areas")
                                        ? "active"
                                        : ""
                                    }`}
                                    href="/service-areas"
                                  >
                                    Service Areas
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    className={` ${
                                      pathname.startsWith("/blog")
                                        ? "active"
                                        : ""
                                    }`}
                                    href="/blog"
                                  >
                                    Blog
                                  </Link>
                                </li>
                                <li>
                                  <Link href="#">
                                    Pages<i className="fa fa-angle-down"></i>
                                  </Link>
                                  <ul className="sub-menu">
                                    <li>
                                      <Link
                                        className={` ${
                                          pathname === "/about-us"
                                            ? "active"
                                            : ""
                                        }`}
                                        href="/about-us"
                                      >
                                        About Us
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        className={` ${
                                          pathname === "/team" ? "active" : ""
                                        }`}
                                        href="/team"
                                      >
                                        Team
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        className={` ${
                                          pathname === "/pricing"
                                            ? "active"
                                            : ""
                                        }`}
                                        href="/pricing"
                                      >
                                        Pricing
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        className={` ${
                                          pathname === "/testimonials"
                                            ? "active"
                                            : ""
                                        }`}
                                        href="/testimonials"
                                      >
                                        Testimonials
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        className={` ${
                                          pathname === "/faq" ? "active" : ""
                                        }`}
                                        href="/faq"
                                      >
                                        Faq&apos;s
                                      </Link>
                                    </li>
                                  </ul>
                                </li>
                                <li>
                                  <Link
                                    className={` ${
                                      pathname === "/contact" ? "active" : ""
                                    }`}
                                    href="/contact"
                                  >
                                    Contact
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        {/* <!-- Menu-Right --> */}
                        <div className="menu-right d-none d-lg-block ms-3">
                          <Link href="/contact" className="theme-btn" style={{ padding: "9px 18px", fontSize: "13.5px", whiteSpace: "nowrap" }}>
                            <i className="fa fa-bolt me-1" style={{ marginRight: "6px" }}></i> Free Growth Audit
                          </Link>
                        </div>
                        {/* <!-- End-Menu-Right --> */}

                        {/* <!-- Mobile Hamburger Toggler (Visible on <992px) --> */}
                        <div className="d-lg-none ms-3 d-flex align-items-center">
                          <MobileOffcanvas isSticky={isSticky} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* <!-- End Header --> */}
    </>
  );
}
