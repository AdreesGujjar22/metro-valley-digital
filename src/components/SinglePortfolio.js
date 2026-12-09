"use client";

import Image from "next/image";
import Link from "next/link";

export default function SinglePortfolio(props) {
  const { image, title, category, href = "/portfolio" } = props;

  const imageUrl = typeof image === "object" ? image.src : image;

  return (
    <div className="portfolio-single">
      <div className="portfolio-img" style={{ width: "100%", height: "280px", position: "relative", overflow: "hidden" }}>
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={title || "Portfolio Project"}
            width={400}
            height={280}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </div>
      <div className="portfolio-content">
        <h4>
          <Link href={href}>{title ? title : "Art & Studio"}</Link>
        </h4>
        <p>{category ? category : "UI/UX, Branding"}</p>
      </div>
      <Link
        className="p-button"
        href={href}
        aria-label={`View project: ${title || "Portfolio Project"}`}
      >
        <i className="fa fa-arrow-right"></i>
      </Link>
    </div>
  );
}
