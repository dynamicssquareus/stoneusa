import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ModelBox from '@/components/ModelBox';

export default function TradeHero({
  backgroundImg = '/img/banner/manufacturing-unit.png',
  backgroundAlt = 'Stone Discover Granite Manufacturing Facility',
  sideBannerImg = '/img/banner/single-page-001.png',
  sideBannerAlt = 'Carved Indian Granite Headstones & Monuments',
  breadcrumbs = [],
  titlePrefix = '',
  titleHighlight = '',
  titleSuffix = '',
  fullTitle = '',
  description = '',
  subDescription = '',
  quoteHeaderText = 'Request to Quote',
  quoteButtonText = 'Request to Quote',
  secondaryHref = '/catalog-download/',
  secondaryLabel = 'Download Catalogue',
  bottomPoints = [],
  stats = [],
  routeRows = [],
}) {
  const resolvedPoints =
    bottomPoints.length > 0
      ? bottomPoints
      : stats.length > 0
      ? stats.map((item) => ({
          icon: item.icon || 'bi-check2-circle',
          label: item.value,
          text: item.label,
        }))
      : routeRows.length > 0
      ? routeRows.map((item) => ({
          icon: item.icon || 'bi-check2-circle',
          label: item.label,
          text: item.value,
        }))
      : [];

  return (
    <header className="th-hero">
      <Image
        src={backgroundImg}
        alt={backgroundAlt}
        fill
        priority
        className="th-hero-bg"
      />
      <div className="th-hero-scrim" aria-hidden="true"></div>
      <div className="th-hero-grid" aria-hidden="true"></div>
      <div className="th-hero-glow" aria-hidden="true"></div>

      <div className="container position-relative th-inner">
        <div className="row align-items-center g-4">
          {/* LEFT COLUMN: EDITORIAL BRIEF */}
          <div className="col-lg-7">
            {breadcrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="th-crumbs">
                <ol>
                  {breadcrumbs.map((crumb, idx) => {
                    const isLast = idx === breadcrumbs.length - 1;
                    return (
                      <li key={crumb.label} aria-current={isLast ? 'page' : undefined}>
                        {crumb.href && !isLast ? (
                          <Link href={crumb.href}>{crumb.label}</Link>
                        ) : (
                          <span>{crumb.label}</span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}

            <h1>
              {fullTitle ? (
                fullTitle
              ) : (
                <>
                  {titlePrefix}
                  {titleHighlight && <span className="th-highlight"> {titleHighlight}</span>}
                  {titleSuffix}
                </>
              )}
            </h1>

            {description &&
              (typeof description === 'string' ? (
                <div className="th-lead" dangerouslySetInnerHTML={{ __html: description }} />
              ) : (
                <div className="th-lead">{description}</div>
              ))}
            {subDescription &&
              (typeof subDescription === 'string' ? (
                <div className="th-sub" dangerouslySetInnerHTML={{ __html: subDescription }} />
              ) : (
                <div className="th-sub">{subDescription}</div>
              ))}

            <div className="th-actions">
              <ModelBox
                className="btn-three th-cta-main"
                headerText={quoteHeaderText}
                buttonText={quoteButtonText}
              />
              <Link href={secondaryHref} className="btn th-cta-alt">
                <i className="bi bi-file-earmark-arrow-down me-2" aria-hidden="true"></i>
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: TRANSPARENT CUTOUT MONUMENT BANNER */}
          <div className="col-lg-5">
            <div className="th-visual-wrap">
              <div className="th-visual-halo" aria-hidden="true"></div>
              <Image
                src={sideBannerImg}
                alt={sideBannerAlt}
                width={563}
                height={563}
                priority
                className="img-fluid th-banner-cutout"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM FULL-WIDTH KEY POINTS BAR */}
        {resolvedPoints.length > 0 && (
          <div className="th-points-bar">
            {resolvedPoints.map((pt) => (
              <div className="th-point-item" key={pt.label}>
                <span className="th-point-ico">
                  <i className={`bi ${pt.icon || 'bi-check2-circle'}`} aria-hidden="true"></i>
                </span>
                <div className="th-point-copy">
                  <strong>{pt.label}</strong>
                  <span>{pt.text}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .th-hero {
          position: relative;
          background: #171411;
          color: #ffffff;
          padding: 40px 0 36px;
          overflow: hidden;
          border-bottom: 1px solid rgba(223, 188, 150, 0.22);
        }
        .th-hero :global(.th-hero-bg) {
          object-fit: cover;
          object-position: center;
          opacity: 0.28;
          z-index: 0;
        }
        .th-hero-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            108deg,
            rgba(17, 15, 12, 0.94) 0%,
            rgba(26, 22, 18, 0.85) 54%,
            rgba(18, 16, 13, 0.78) 100%
          );
        }
        .th-hero-grid {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(223, 188, 150, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(223, 188, 150, 0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse at 72% 45%, rgba(0, 0, 0, 0.9) 0%, transparent 72%);
        }
        .th-hero-glow {
          position: absolute;
          top: -80px;
          right: -40px;
          width: 520px;
          height: 520px;
          border-radius: 50%;
          z-index: 1;
          pointer-events: none;
          background: radial-gradient(
            circle,
            rgba(223, 188, 150, 0.2) 0%,
            rgba(170, 125, 74, 0.12) 42%,
            transparent 72%
          );
        }
        .th-inner {
          z-index: 2;
        }

        /* Breadcrumb Pill */
        .th-crumbs {
          margin-bottom: 16px;
        }
        .th-crumbs ol {
          list-style: none;
          display: inline-flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 7px;
          padding: 5px 13px;
          margin: 0;
          font-size: 12.5px;
          color: #d6cdc2;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(223, 188, 150, 0.22);
          border-radius: 999px;
        }
        .th-crumbs li + li::before {
          content: '/';
          margin-right: 7px;
          color: #8f7e6b;
        }
        .th-crumbs :global(a) {
          color: #dfbc96;
          font-weight: 600;
          text-decoration: none;
        }
        .th-crumbs :global(a:hover) {
          color: #ffffff;
        }

        /* Title & Copy */
        .th-hero h1 {
          font-size: 40px;
          font-weight: 700;
          line-height: 1.16;
          color: #ffffff;
          margin-bottom: 16px;
          letter-spacing: -0.3px;
        }
        .th-highlight {
          background-image: linear-gradient(102deg, #f3d7b6 0%, #ff9b4e 95%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .th-lead {
          color: #ebe5dd;
          font-size: 16px;
          line-height: 1.66;
          margin-bottom: 10px;
          max-width: 62ch;
        }
        .th-lead :global(p),
        .th-sub :global(p) {
          margin-bottom: 8px;
          color: inherit;
          font-size: inherit;
          line-height: inherit;
        }
        .th-lead :global(p:last-child),
        .th-sub :global(p:last-child) {
          margin-bottom: 0;
        }
        .th-lead :global(a),
        .th-sub :global(a) {
          color: #f3d7b6;
          text-decoration: underline;
        }
        .th-sub {
          color: #c8bfb4;
          font-size: 14.5px;
          line-height: 1.6;
          margin-bottom: 0;
          max-width: 60ch;
        }

        /* CTAs */
        .th-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: stretch;
          gap: 13px;
          margin-top: 24px;
        }
        .th-actions :global(.custom-model) {
          display: inline-flex;
        }
        .th-hero :global(.th-cta-main),
        .th-hero :global(.th-cta-alt) {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          min-height: 48px;
          padding: 12px 24px !important;
          font-size: 14.5px !important;
          font-weight: 700 !important;
          border-radius: 6px !important;
          white-space: nowrap;
          text-decoration: none !important;
          transition: all 0.25s ease !important;
        }
        .th-hero :global(.th-cta-alt) {
          border: 1.5px solid rgba(223, 188, 150, 0.72) !important;
          color: #ffffff !important;
          background: rgba(255, 255, 255, 0.06) !important;
        }
        .th-hero :global(.th-cta-alt:hover) {
          background: #ffffff !important;
          border-color: #ffffff !important;
          color: #1b1b1b !important;
        }

        /* Right Transparent Banner Image */
        .th-visual-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px 0;
        }
        .th-visual-halo {
          position: absolute;
          width: 82%;
          height: 82%;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(223, 188, 150, 0.26) 0%,
            rgba(170, 125, 74, 0.14) 48%,
            transparent 72%
          );
          filter: blur(18px);
          z-index: 0;
          pointer-events: none;
        }
        .th-visual-wrap :global(.th-banner-cutout) {
          position: relative;
          z-index: 1;
          max-width: 440px;
          width: 100%;
          height: auto;
          filter: drop-shadow(0 24px 36px rgba(0, 0, 0, 0.58));
        }

        /* Bottom Full-Width Points Bar */
        .th-points-bar {
          margin-top: 28px;
          padding: 16px 20px;
          background: rgba(255, 255, 255, 0.055);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(223, 188, 150, 0.28);
          border-top: 2px solid #aa7d4a;
          border-radius: 12px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .th-point-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding-right: 12px;
          border-right: 1px solid rgba(255, 255, 255, 0.11);
        }
        .th-point-item:last-child {
          border-right: none;
          padding-right: 0;
        }
        .th-point-ico {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: rgba(223, 188, 150, 0.14);
          border: 1px solid rgba(223, 188, 150, 0.32);
          color: #dfbc96;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .th-point-copy strong {
          display: block;
          font-size: 13.5px;
          font-weight: 700;
          color: #dfbc96;
          margin-bottom: 2px;
          line-height: 1.25;
        }
        .th-point-copy span {
          display: block;
          font-size: 12.5px;
          color: #ded7ce;
          line-height: 1.4;
        }

        /* Responsive */
        @media (max-width: 1199px) {
          .th-hero h1 {
            font-size: 36px;
          }
          .th-visual-wrap :global(.th-banner-cutout) {
            max-width: 380px;
          }
        }
        @media (max-width: 991px) {
          .th-hero {
            padding: 32px 0 34px;
          }
          .th-hero h1 {
            font-size: 32px;
          }
          .th-visual-wrap :global(.th-banner-cutout) {
            max-width: 340px;
          }
          .th-points-bar {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px 18px;
          }
          .th-point-item {
            border-right: none;
            padding-right: 0;
          }
        }
        @media (max-width: 767px) {
          .th-hero h1 {
            font-size: 27px;
          }
          .th-lead {
            font-size: 15px;
          }
          .th-visual-wrap :global(.th-banner-cutout) {
            max-width: 280px;
          }
          .th-points-bar {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 14px 16px;
          }
        }
        @media (max-width: 480px) {
          .th-actions :global(.custom-model),
          .th-hero :global(.th-cta-main),
          .th-hero :global(.th-cta-alt) {
            width: 100%;
          }
        }
      `}</style>
    </header>
  );
}
