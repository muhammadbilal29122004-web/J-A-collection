"use client";

import "./HeroVideo.css";

export default function HeroVideo() {
    return (
        <section className="hero">
            <div className="hero__video-wrap">
                <video
                    className="hero__video"
                    src="/J&Acollectionvedio.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                />
                {/* subtle dark overlay so any future text is readable */}
                <div className="hero__overlay" />

                <div className="hero__content">
                    <h1 className="hero__title">J & A Collection</h1>
                    <p className="hero__subtitle">The Epitome of Elegance</p>
                </div>

                <div className="hero__scroll-indicator">
                    <div className="hero__scroll-line" />
                </div>
            </div>
        </section>
    );
}
