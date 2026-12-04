import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import FooterContactForm from './FooterContactForm';
import ScrollToTopButton from './ScrollToTopButton';
import Image from 'next/image';
import FloatingContact from './FloatingContact';
import ModelBox from './ModelBox';

const Footer = ({ faq }) => {
    const router = useRouter();
    const { pathname } = router;

    let footerClass = '';

    if (
        pathname === '/contact-us' ||
        pathname === '/about-us' ||
        pathname === '/thank-you' ||
        pathname === '/get-quote-now' ||
        pathname === '/catalog-download' ||
        pathname === '/tombstones-monuments'
    ) {
        footerClass = 'footer-pad';
    }

    return (
        <>
            <FooterContactForm faq={faq} />

            {/* Full-Width Common Trade CTA Bar */}
            <section id="quote" className="footer-subscriber m-t-80 fcta-bar">
                <div className="container">
                    <div className="fcta-row">
                        <div className="fcta-left">
                            <h2>Need Wholesale Granite Pricing or a Custom Quote?</h2>
                            <div className="fcta-meta">
                                <a href="tel:+18582935368" className="fcta-link-item">
                                    <i className="bi bi-telephone-fill"></i>
                                    <span>Sales &amp; Support:</span>
                                    <strong>+1 (858) 293-5368</strong>
                                </a>
                                <span className="fcta-sep" aria-hidden="true"></span>
                                <a href="mailto:info@stonediscover.com" className="fcta-link-item">
                                    <i className="bi bi-envelope-fill"></i>
                                    <span>Or Mail us at:</span>
                                    <strong>info@stonediscover.com</strong>
                                </a>
                            </div>
                        </div>

                        <div className="fcta-right">
                            <ModelBox
                                className="fcta-btn-solid"
                                headerText="Request a Wholesale Quote"
                                buttonText="Request a Quote"
                            />
                            <Link href="/catalog-download/" className="fcta-btn-white">
                                Download Catalogue
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <footer id="footer" className="footer">
                <div className={`footer-top ${footerClass}`}>
                    <div className='container'>
                        <div className='row'>
                            <div className="col-lg-4 col-md-12 footer-info">
                                <a href="/" className="logo d-flex align-items-center">
                                    <Image src="/stone-logo.png" alt="stone-logo" width={200} height={30} />
                                </a>
                                <p>Stone Discover is a direct manufacturer and wholesale exporter of premium granite monuments from India — supplying memorial dealers, funeral homes, and cemetery suppliers across the USA, Canada, Australia, and Europe since 1984. Factory-direct. ISO 9001 certified. No middlemen.</p>
                                <div className="social-links mt-3">
                                    <a href="https://www.linkedin.com/company/stonediscover/" className="linkedin" target='_blank' rel="noopener noreferrer"><i className="bi bi-linkedin"></i></a>
                                    <a href="https://in.pinterest.com/stone_discover_india/" className="facebook" target='_blank' rel="noopener noreferrer"><i className="bi bi-pinterest"></i></a>
                                    <a href="https://www.instagram.com/stone_discover/" className="instagram" target='_blank' rel="noopener noreferrer"><i className="bi bi-instagram"></i></a>
                                </div>
                            </div>
                            <div className="col-lg-2 col-6 footer-links">
                                <h4>Company</h4>
                                <ul>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/about-us/">About us</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/tombstones-monuments/">Monuments</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/headstones/">Headstone</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/photo-gallery/">Photo Gallery</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/blog/">Blogs</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/contact-us/">Contact Us</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/terms-of-use/">Terms of service</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/privacy-policy/">Privacy policy</a></li>
                                </ul>
                            </div>
                            <div className="col-lg-2 col-6 footer-links">
                                <h4>Our Products</h4>
                                <ul>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/headstones/angel/">Angel Headstone</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/headstones/book/">Book Headstones</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/tombstones-monuments/columbarium/">Columbarium</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/headstones/flat/">Flat Marker</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/headstones/vases/">Headstone Vases</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/tombstones-monuments/kerb-sets/">Kerb Sets</a></li>
                                    <li><i className="bi bi-chevron-right"></i> <a href="/tombstones-monuments/bench/">Memorial Bench</a></li>
                                </ul>
                            </div>
                            <div className="col-lg-4 col-md-12 footer-contact text-md-start">
                                <h4>Useful info</h4>
                                <p><b>Office:</b> 1116, JMD Megapolis, Sector 48, Gurugram, Haryana 122018.</p>
                                <p><b>Factory:</b> SY.No.33, Alinagar, Chetlapotham Village, Jinaram-Mandal, Sangareddy, Telangana 502319.</p>
                                <p><b>Customer Support &amp; Sales(India):</b> <a href="tel:+919667584700">+91 966 758 4700</a></p>
                                <p><b>Customer Support &amp; Sales(USA):</b> <a href="tel:+18582935368">+1 858 293 5368</a></p>
                                <p><b>Email:</b> <a href="mailto:info@stonediscover.com">info@stonediscover.com</a></p>
                                <p><b>Working Time:</b> Mon-Sat: 8 AM - 5 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='bottom-footer'>
                    <div className="container">
                        <div className="copyright">© Copyright 2026 Stone Discover, Inc. All rights reserved. Various trademarks held by their respective owners.</div>
                    </div>
                </div>
            </footer>
            <ScrollToTopButton />
            <FloatingContact />

            <style jsx>{`
                .fcta-bar {
                    padding: 34px 0;
                }
                .fcta-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 28px;
                }
                .fcta-left h2 {
                    font-size: 26px;
                    font-weight: 700;
                    color: #1b1815;
                    margin-bottom: 10px;
                    line-height: 1.25;
                }
                .fcta-meta {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 12px 20px;
                }
                .fcta-link-item {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    color: #3d382a;
                    font-size: 15px;
                    text-decoration: none;
                }
                .fcta-link-item i {
                    color: #1b1815;
                    font-size: 14px;
                }
                .fcta-link-item strong {
                    color: #1b1815;
                    font-weight: 700;
                }
                .fcta-link-item:hover strong {
                    text-decoration: underline;
                }
                .fcta-sep {
                    width: 1px;
                    height: 18px;
                    background: rgba(27, 24, 21, 0.25);
                }

                .fcta-right {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex-shrink: 0;
                }
                .fcta-right :global(.custom-model) {
                    display: inline-flex;
                }
                .fcta-right :global(.fcta-btn-solid),
                .fcta-right :global(.fcta-btn-white) {
                    display: inline-flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    min-height: 46px;
                    padding: 11px 24px !important;
                    border-radius: 4px !important;
                    font-size: 14px !important;
                    font-weight: 700 !important;
                    white-space: nowrap;
                    text-decoration: none !important;
                    transition: all 0.25s ease !important;
                }
                .fcta-right :global(.fcta-btn-solid) {
                    background-color: #1b1b1b !important;
                    border: 1.5px solid #1b1b1b !important;
                    color: #ffffff !important;
                }
                .fcta-right :global(.fcta-btn-solid:hover) {
                    background-color: #d95404 !important;
                    border-color: #d95404 !important;
                    color: #ffffff !important;
                }
                .fcta-right :global(.fcta-btn-white) {
                    background-color: #ffffff !important;
                    border: 1.5px solid #ffffff !important;
                    color: #1b1b1b !important;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
                }
                .fcta-right :global(.fcta-btn-white:hover) {
                    background-color: #fbf7f3 !important;
                    border-color: #1b1b1b !important;
                    color: #1b1b1b !important;
                }

                @media (max-width: 991px) {
                    .fcta-row {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 20px;
                    }
                    .fcta-left h2 {
                        font-size: 23px;
                    }
                }

                @media (max-width: 575px) {
                    .fcta-bar {
                        padding: 28px 0;
                    }
                    .fcta-left h2 {
                        font-size: 20px;
                    }
                    .fcta-sep {
                        display: none;
                    }
                    .fcta-right {
                        width: 100%;
                        flex-direction: column;
                    }
                    .fcta-right :global(.custom-model),
                    .fcta-right :global(.fcta-btn-solid),
                    .fcta-right :global(.fcta-btn-white) {
                        width: 100%;
                    }
                }
            `}</style>
        </>
    );
};

export default Footer;
