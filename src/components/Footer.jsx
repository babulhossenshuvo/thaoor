import React from 'react';
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top grid grid-4">
                    <div className="footer-brand">
                        <h2 className="logo">TAHOOR</h2>
                        <p className="description">Modest Modern & Elegant Apparel for Millennial Muslim Women.</p>
                        <ul className="contact-info">
                            <li><MapPin size={16} /> Dhaka, Bangladesh</li>
                            <li><Phone size={16} /> +8801949242464</li>
                            <li><Mail size={16} /> info@tahoorstudio.com</li>
                        </ul>
                        <div className="social-links flex">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Youtube size={20} /></a>
                            <a href="#"><Phone size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>Info</h3>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">The blog</a></li>
                            <li><a href="#">Terms and Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Delivery Policy</a></li>
                            <li><a href="#">Refund Policy</a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Outlets</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Accounts</h3>
                        <ul>
                            <li><a href="#">My account</a></li>
                            <li><a href="#">My orders</a></li>
                            <li><a href="#">My wishlist</a></li>
                            <li><a href="#">Payment history</a></li>
                            <li><a href="#">Support ticket</a></li>
                            <li><a href="#">Order Tracking</a></li>
                            <li><a href="#">Update Pricelist</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Showroom Location</h3>
                        <ul>
                            <li><a href="#">Customer Care</a></li>
                            <li><a href="#">Track my order</a></li>
                            <li><a href="#">Return & Refund</a></li>
                            <li><a href="#">Shipping & Delivery</a></li>
                        </ul>
                        <div className="newsletter">
                            <h3>Sign Up Newsletter</h3>
                            <p>Don't worry, we won't spam you!</p>
                            <div className="newsletter-form flex">
                                <input type="email" placeholder="Type Your E-mail" />
                                <button type="submit">↗</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom flex-between">
                    <div className="copyright">
                        <p>Copyright © 2025 Tahoor</p>
                        <p>Developed by <strong>Getcommerce</strong></p>
                    </div>
                    <div className="payment-methods">
                        <p>Pay With</p>
                        <img src="https://via.placeholder.com/600x50?text=Payment+Methods+Gateway+Logos" alt="Payment Methods" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
