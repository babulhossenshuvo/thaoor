import React from 'react';
import { Heart, Plus } from 'lucide-react';

const ProductCarousel = () => {
    const products = [
        { name: "COFFEE - SHINY CHEESE COTTON SCARF", price: "৳680", image: "https://via.placeholder.com/400x500?text=Coffee+Scarf" },
        { name: "BLACK - CHEESE COTTON SCARF", price: "৳780", image: "https://via.placeholder.com/400x500?text=Black+Scarf" },
        { name: "SLATE BLUE - CHEESE COTTON SCARF", price: "৳780", image: "https://via.placeholder.com/400x500?text=Slate+Blue+Scarf" },
        { name: "DEEP OLIVE - CHEESE COTTON SCARF", price: "৳780", image: "https://via.placeholder.com/400x500?text=Deep+Olive+Scarf" }
    ];

    return (
        <section className="product-carousel container">
            <h2 className="section-title">NEW IN</h2>
            <div className="grid grid-4">
                {products.map((product, idx) => (
                    <div key={idx} className="product-card">
                        <div className="product-image">
                            <img src={product.image} alt={product.name} />
                            <button className="wishlist-btn"><Heart size={18} /></button>
                            <button className="add-cart-btn"><Plus size={18} /></button>
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="price">{product.price}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="carousel-dots flex-center">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
            </div>
        </section>
    );
};

export default ProductCarousel;
