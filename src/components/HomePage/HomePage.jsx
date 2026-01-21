import React, { useState, useEffect } from 'react'
import './HomePage.css'
import { FaShoppingBag, FaShippingFast, FaShieldAlt, FaHeadset } from 'react-icons/fa'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

// Product images - using Unsplash for shoe and product images
const PRODUCTS = [
  {
    id: 1,
    name: "Premium Sneakers",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
    category: "Shoes"
  },
  {
    id: 2,
    name: "Running Shoes",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop",
    category: "Shoes"
  },
  {
    id: 4,
    name: "Designer Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
    category: "Accessories"
  },
  {
    id: 5,
    name: "Wireless Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
    category: "Electronics"
  },
  {
    id: 6,
    name: "Stylish Bag",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop",
    category: "Accessories"
  },
  {
    id: 7,
    name: "Sport Shoes",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop",
    category: "Shoes"
  },
  {
    id: 8,
    name: "Smartphone",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop",
    category: "Electronics"
  }
]

const HomePage = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-rotate carousel
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % PRODUCTS.length)
    }, 3000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % PRODUCTS.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + PRODUCTS.length) % PRODUCTS.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background-elements">
          <div className="hero-circle hero-circle-1"></div>
          <div className="hero-circle hero-circle-2"></div>
          <div className="hero-circle hero-circle-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            <span>Premium Quality Products</span>
          </div>
          <h1 className="hero-title">
            Welcome to Our <span className="title-highlight">Store</span>
          </h1>
          <p className="hero-subtitle">
            Discover amazing products with unbeatable quality and service
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">5K+</div>
              <div className="stat-label">Products</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
          <div className="hero-actions">
            <button className="cta-button primary">Shop Now</button>
            <button className="cta-button secondary">Learn More</button>
          </div>
        </div>
      </section>

      {/* Product Carousel Section */}
      <section className="carousel-section">
        <div className="carousel-container">
          <h2 className="carousel-title">Featured Products</h2>
          <p className="carousel-subtitle">Browse our latest collection</p>
          
          <div className="carousel-wrapper">
            <button className="carousel-button prev" onClick={prevSlide} aria-label="Previous">
              <FiChevronLeft />
            </button>
            
            <div className="carousel-track">
              <div 
                className="carousel-slides" 
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {PRODUCTS.map((product, index) => (
                  <div key={product.id} className="carousel-slide">
                    <div className="product-card">
                      <div className="product-image-wrapper">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="product-image"
                          loading="lazy"
                        />
                        <div className="product-category">{product.category}</div>
                      </div>
                      <div className="product-info">
                        <h3 className="product-name">{product.name}</h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="carousel-button next" onClick={nextSlide} aria-label="Next">
              <FiChevronRight />
            </button>
          </div>

          {/* Dots indicator */}
          <div className="carousel-dots">
            {PRODUCTS.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">
              <FaShoppingBag />
            </div>
            <h3 className="feature-title">Wide Selection</h3>
            <p className="feature-description">
              Browse through thousands of products across multiple categories
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <FaShippingFast />
            </div>
            <h3 className="feature-title">Fast Shipping</h3>
            <p className="feature-description">
              Get your orders delivered quickly with our express delivery options
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <FaShieldAlt />
            </div>
            <h3 className="feature-title">Secure Payments</h3>
            <p className="feature-description">
              Shop with confidence using our encrypted and secure payment system
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <FaHeadset />
            </div>
            <h3 className="feature-title">24/7 Support</h3>
            <p className="feature-description">
              Our customer support team is always here to help you anytime
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-content">
          <h2 className="section-title">Why Choose Us?</h2>
          <p className="section-description">
            We are committed to providing the best shopping experience with top-quality 
            products, competitive prices, and exceptional customer service. Join thousands 
            of satisfied customers who trust us for all their shopping needs.
          </p>
        </div>
      </section>
    </div>
  )
}

export default HomePage