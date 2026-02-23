"use client";

import "./Navbar.css";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
    { label: "New Arrivals", href: "#" },
    { label: "Lawn", href: "#" },
    { label: "Formals", href: "#" },
    { label: "Pret", href: "#" },
    { label: "Luxury", href: "#" },
    { label: "Sale", href: "#" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Top announcement bar */}
            <div className="announcement-bar">
                <p>Free Delivery All Over Pakistan</p>
            </div>

            {/* Main Navbar */}
            <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
                {/* Left: nav links (desktop) */}
                <div className="navbar__links navbar__links--left">
                    {navLinks.slice(0, 3).map((link) => (
                        <Link key={link.label} href={link.href} className="navbar__link">
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Center: Brand Logo */}
                <div className="navbar__brand">
                    <Link href="/" className="navbar__logo">
                        J &amp; A Collection
                    </Link>
                </div>

                {/* Right: nav links (desktop) */}
                <div className="navbar__links navbar__links--right">
                    {navLinks.slice(3).map((link) => (
                        <Link key={link.label} href={link.href} className="navbar__link">
                            {link.label}
                        </Link>
                    ))}

                    {/* Icons */}
                    <div className="navbar__icons">
                        <button className="navbar__icon-btn" aria-label="Search">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button>
                        <button className="navbar__icon-btn" aria-label="Cart">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                            <span className="navbar__cart-count">0</span>
                        </button>
                    </div>
                </div>

                {/* Hamburger (mobile) */}
                <button
                    className="navbar__hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`hamburger-line ${menuOpen ? "open-top" : ""}`} />
                    <span className={`hamburger-line ${menuOpen ? "open-mid" : ""}`} />
                    <span className={`hamburger-line ${menuOpen ? "open-bot" : ""}`} />
                </button>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
                <div className="mobile-menu__brand">J &amp; A Collection</div>
                {navLinks.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        className="mobile-menu__link"
                        onClick={() => setMenuOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
                <div className="mobile-menu__icons">
                    <button className="navbar__icon-btn" aria-label="Search">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        Search
                    </button>
                    <button className="navbar__icon-btn" aria-label="Cart">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        Cart (0)
                    </button>
                </div>
            </div>

            {/* Mobile overlay */}
            {menuOpen && (
                <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />
            )}
        </>
    );
}
