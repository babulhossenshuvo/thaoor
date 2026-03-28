import React from 'react';

const ShopByCategory = () => {
    return (
        <section className="shop-by-category container">
            <h2 className="section-title">SHOP BY CATEGORY</h2>
            <div className="grid grid-4">
                <div className="category-item-circle">
                    <img src="https://via.placeholder.com/300?text=Model+1" alt="Cat 1" />
                </div>
                <div className="category-item-circle">
                    <img src="https://via.placeholder.com/300?text=Model+2" alt="Cat 2" />
                </div>
                <div className="category-item-circle">
                    <img src="https://via.placeholder.com/300?text=Model+3" alt="Cat 3" />
                </div>
                <div className="category-item-circle">
                    <img src="https://via.placeholder.com/300?text=Model+4" alt="Cat 4" />
                </div>
            </div>
        </section>
    );
};

export default ShopByCategory;
