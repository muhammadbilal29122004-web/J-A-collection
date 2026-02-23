"use client";

import Image from "next/image";
import "./DuoSection.css"; // Reusing the same CSS

export default function DuoSectionTwo() {
    return (
        <section className="duo-section">
            <div className="duo-header">
                <h2 className="duo-title">Timeless Originals</h2>
                <p className="duo-subtitle">Masterfully crafted for the modern woman</p>
            </div>
            <div className="duo-grid">
                <a href="#" className="duo-card">
                    <div className="duo-card__img-wrap">
                        <Image
                            src="/J&Acollection6.jpg"
                            alt="J & A Collection - Look 3"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="duo-card__img"
                        />
                        <div className="duo-card__overlay">
                            <span className="duo-card__btn">View details</span>
                        </div>
                    </div>
                </a>

                <a href="#" className="duo-card">
                    <div className="duo-card__img-wrap">
                        <Image
                            src="/J&Acollection7.jpg"
                            alt="J & A Collection - Look 4"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="duo-card__img"
                        />
                        <div className="duo-card__overlay">
                            <span className="duo-card__btn">View details</span>
                        </div>
                    </div>
                </a>
            </div>
        </section>
    );
}
