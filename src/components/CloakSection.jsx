import React, { useState } from 'react';

const CloakSection = () => {
    const categories = ['Cloak', 'Batwing', 'Kurti', 'Shrug'];
    const [activeTab, setActiveTab] = useState('Cloak');

    return (
        <section className="cloak-section">
            <div className="container">
                <div className="tabs-header flex-center">
                    <div className="diamond-icon">◆</div>
                    <div className="tabs flex">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
                                onClick={() => setActiveTab(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="diamond-icon">◆</div>
                </div>

                <div className="grid grid-4 products-grid">
                    {[1, 2, 3, 4].map(idx => (
                        <div key={idx} className="tab-product-card">
                            <img src={`https://via.placeholder.com/400x500?text=${activeTab}+${idx}`} alt={activeTab} />
                        </div>
                    ))}
                </div>

                <div className="see-more flex-center">
                    <a href="#" className="see-more-btn">
                        SEE MORE {activeTab.toUpperCase()}S <span className="arrow">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CloakSection;
