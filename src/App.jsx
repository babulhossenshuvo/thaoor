import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGallery from './components/CategoryGallery';
import ProductCarousel from './components/ProductCarousel';
import ShopByCategory from './components/ShopByCategory';
import CloakSection from './components/CloakSection';
import FlagshipStores from './components/FlagshipStores';
import Footer from './components/Footer';

function App() {
    const [cartCount, setCartCount] = useState(1);

    return (
        <div className="app">
            <Header cartCount={cartCount} />
            <main>
                <Hero />
                <CategoryGallery />
                <ProductCarousel />
                <ShopByCategory />
                <CloakSection />
                <FlagshipStores />
            </main>
            <Footer />

            {/* Floating Cart Indicator as seen in screenshot */}
            <div className="floating-cart">
                <div className="cart-badge">
                    <span className="count">{cartCount} items</span>
                    <span className="price">৳4,200</span>
                </div>
            </div>

            {/* Scroll to Top */}
            <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
            </button>

            {/* Chat Bot */}
            <div className="chat-trigger">
                <img src="https://via.placeholder.com/40" alt="Chat" />
            </div>
        </div>
    );
}

export default App;
