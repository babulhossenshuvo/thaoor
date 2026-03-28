import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <div className="hero-image-placeholder">
                    {/* Main Hero Background Image */}
                    <div className="hero-bg" style={{
                        backgroundColor: '#e5e7eb',
                        height: '80vh',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#9ca3af',
                        fontSize: '1.2rem'
                    }}>
                        [Hero Main Image - Now Available at Outlet & Online]
                    </div>

                    <div className="hero-overlay">
                        <div className="hero-text-content">
                            <span className="small-tag">now</span>
                            <h1 className="hero-title">Available</h1>
                            <p className="hero-subtitle">AT OUTLET & ONLINE</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
