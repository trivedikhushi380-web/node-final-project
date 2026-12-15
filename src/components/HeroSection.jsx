

import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../ui/HeroSection.css";


const slides = [1, 2, 3, 4, 5].map((n) => `/images/banner/b-${n}.webp`);

function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    
    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    
    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    return (
        <section className="hero-section">
            <div className="container">
                <div className="hero-banner">

                
                    <div className="hero-image">
                        <img
                            src={slides[currentIndex]}
                            alt={`Slide ${currentIndex + 1}`}
                            key={currentIndex}
                        />
                    </div>

                    <div className="row align-items-center hero-row">

                      
                        <div className="col-lg-6 col-md-7">
                            <div className="hero-content">
                                <h1>
                                    We Ship Over 45
                                    <br />
                                    Million Products
                                    <br />
                                    Worldwide
                                </h1>

                                <Link to="/collection" className="shop-btn">
                                    SHOP NOW
                                </Link>
                            </div>
                        </div>

                    </div>

                  
                    <div className="hero-arrows">
                        <button type="button" onClick={prevSlide} aria-label="Previous slide">
                            <FaChevronLeft />
                        </button>

                        <button type="button" onClick={nextSlide} aria-label="Next slide">
                            <FaChevronRight />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default HeroSection;