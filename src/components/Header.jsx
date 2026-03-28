import React from 'react';
import { Search, Heart, ShoppingBag, User } from 'lucide-react';

const Header = ({ cartCount }) => {
    const navItems = [
        'NEW IN', 'EID 2026', 'EVENING ENSEMBLE', 'ABAYAS', 'KIMONO', 'SCARF', 'KHIMAR', 'CLOAK', 'SHRUG'
    ];

    return (
        <header className="header glass">
            <div className="container flex-between">
                <div className="logo">
                    <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', letterSpacing: '2px' }}>
                        TAHOOR
                    </h1>
                    <span style={{ fontSize: '0.6rem', display: 'block', marginTop: '-5px', textAlign: 'center' }}>keep true</span>
                </div>

                <nav className="desktop-nav">
                    <ul className="flex">
                        {navItems.map((item) => (
                            <li key={item}>
                                <a href={`#${item.toLowerCase().replace(' ', '-')}`}>{item}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-actions flex">
                    <button className="icon-btn"><Search size={20} /></button>
                    <button className="icon-btn flex-center">
                        <Heart size={20} />
                        <span className="badge">0</span>
                    </button>
                    <button className="icon-btn flex-center">
                        <ShoppingBag size={20} />
                        <span className="badge">{cartCount}</span>
                    </button>
                    <button className="icon-btn"><User size={20} /></button>
                </div>
            </div>
        </header>
    );
};

export default Header;
