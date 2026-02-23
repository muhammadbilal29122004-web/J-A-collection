"use client";

import Image from "next/image";
import "./DuoSection.css";

export default function DuoSection() {
    return (
        <section className="duo-section">
            <div className="duo-header">
                <h2 className="duo-title">The Signature Edit</h2>
                <p className="duo-subtitle">Discover our most coveted pieces of the season</p>
            </div>
            <div className="duo-grid">
                <a href="#" className="duo-card">
                    <div className="duo-card__img-wrap">
                        <Image
                            src="/J&Acollection4.jpg"
                            alt="J & A Collection - Look 1"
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
                            src="/J&Acollection5.jpg"
                            alt="J & A Collection - Look 2"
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
