"use client";

import Image from "next/image";
import "./CategorySection.css";

const categories = [
    {
        id: 1,
        image: "/J&Acollection1.jpg",
        label: "STITCHED LAWN '26",
        href: "#",
    },
    {
        id: 2,
        image: "/J&Acollection2.jpg",
        label: "LUXURY PRET",
        href: "#",
    },
    {
        id: 3,
        image: "/J&Acollection3.jpg",
        label: "FORMALS",
        href: "#",
    },
];

export default function CategorySection() {
    return (
        <section className="category-section">
            <div className="category-grid">
                {categories.map((cat) => (
                    <a key={cat.id} href={cat.href} className="category-card">
                        <div className="category-card__img-wrap">
                            <Image
                                src={cat.image}
                                alt={cat.label}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="category-card__img"
                            />
                            {/* bottom gradient for label readability */}
                            <div className="category-card__gradient" />
                        </div>
                        <p className="category-card__label">{cat.label}</p>
                    </a>
                ))}
            </div>
        </section>
    );
}
