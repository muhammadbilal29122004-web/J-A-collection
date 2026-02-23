"use client";

import "./Footer.css";
import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__brand">
                    <h2 className="footer__logo">J & A Collection</h2>
                    <p className="footer__tagline">The Epitome of Elegance</p>
                </div>

                <div className="footer__grid">
                    <div className="footer__col">
                        <h3 className="footer__heading">SHOP</h3>
                        <ul className="footer__list">
                            <li><Link href="#" className="footer__link">New Arrivals</Link></li>
                            <li><Link href="#" className="footer__link">Lawn '26</Link></li>
                            <li><Link href="#" className="footer__link">Luxury Pret</Link></li>
                            <li><Link href="#" className="footer__link">Formals</Link></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <h3 className="footer__heading">SUPPORT</h3>
                        <ul className="footer__list">
                            <li><Link href="#" className="footer__link">Contact Us</Link></li>
                            <li><Link href="#" className="footer__link">Shipping Policy</Link></li>
                            <li><Link href="#" className="footer__link">Returns & Exchanges</Link></li>
                            <li><Link href="#" className="footer__link">FAQs</Link></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <h3 className="footer__heading">FOLLOW US</h3>
                        <div className="footer__social">
                            <Link href="#" className="footer__link">Instagram</Link>
                            <Link href="#" className="footer__link">Facebook</Link>
                            <Link href="#" className="footer__link">Pinterest</Link>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        &copy; {currentYear} J & A Collection. All Rights Reserved.
                    </p>
                    <p className="footer__credit">
                        Developed by <span className="footer__credit-name">Tech Sparks</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
