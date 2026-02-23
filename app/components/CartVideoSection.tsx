"use client";

import "./CartVideoSection.css";

const cartVideos = [
    {
        id: 1,
        src: "/Cart1.mp4",
        label: "SUMMER ESSENTIALS",
        href: "#",
    },
    {
        id: 2,
        src: "/cart2.mp4",
        label: "NIGHT COUTURE",
        href: "#",
    },
    {
        id: 3,
        src: "/cart3.mp4",
        label: "FESTIVE EDIT",
        href: "#",
    },
];

export default function CartVideoSection() {
    return (
        <section className="cart-video-section">
            <div className="cart-video-grid">
                {cartVideos.map((item) => (
                    <a key={item.id} href={item.href} className="cart-video-card">
                        <div className="cart-video-card__video-wrap">
                            <video
                                src={item.src}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="cart-video-card__video"
                            />
                            <div className="cart-video-card__gradient" />
                        </div>
                        <p className="cart-video-card__label">{item.label}</p>
                    </a>
                ))}
            </div>
        </section>
    );
}
