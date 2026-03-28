import React from 'react';

const CategoryGallery = () => {
    const categories = [
        {
            title: "THE SIGNATURE ABAYA",
            desc: "Timeless silhouettes designed for the modern woman—embrace the art of effortless grace.",
            image: "https://via.placeholder.com/400x500?text=Signature+Abaya"
        },
        {
            title: "MAJESTIC CLOAKS",
            desc: "Bold textures and flowing layers that redefine modest luxury for every occasion.",
            image: "https://via.placeholder.com/400x500?text=Majestic+Cloaks"
        },
        {
            title: "CO-ORD",
            desc: "Lightweight and versatile layering pieces to transition seamlessly from day to night.",
            image: "https://via.placeholder.com/400x500?text=Co-ord"
        },
        {
            title: "EVENING GOWNS",
            desc: "Sophisticated floor-length designs crafted for your most memorable and elegant moments.",
            image: "https://via.placeholder.com/400x500?text=Evening+Gowns"
        }
    ];

    return (
        <section className="category-gallery container">
            <div className="grid grid-4">
                {categories.map((cat, idx) => (
                    <div key={idx} className="category-card fade-in" style={{ animationDelay: `${idx * 0.2}s` }}>
                        <div className="card-image">
                            <img src={cat.image} alt={cat.title} />
                        </div>
                        <div className="card-info">
                            <h3>{cat.title}</h3>
                            <p>{cat.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategoryGallery;
