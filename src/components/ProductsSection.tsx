import React from 'react';
import { Star, ShoppingCart, Shield, Heart, Zap } from 'lucide-react';

const ProductsSection = () => {
  const products = [
    {
      name: 'Professional Whitening Kit',
      description: 'At-home whitening system with professional-grade gel for safe, effective results.',
      price: '$89.99',
      originalPrice: '$129.99',
      rating: 4.8,
      reviews: 156,
      image: 'https://images.pexels.com/photos/6528037/pexels-photo-6528037.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Professional Grade', 'Safe Formula', '2-Week Treatment'],
      badge: 'Best Seller'
    },
    {
      name: 'Electric Toothbrush Pro',
      description: 'Advanced sonic toothbrush with multiple cleaning modes and smart timer.',
      price: '$159.99',
      originalPrice: '$199.99',
      rating: 4.9,
      reviews: 203,
      image: 'https://images.pexels.com/photos/4269923/pexels-photo-4269923.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Sonic Technology', 'Smart Timer', '30-Day Battery'],
      badge: 'Recommended'
    },
    {
      name: 'Night Guard Custom Fit',
      description: 'Custom-fitted night guard to protect teeth from grinding and clenching.',
      price: '$199.99',
      originalPrice: '$249.99',
      rating: 4.7,
      reviews: 89,
      image: 'https://images.pexels.com/photos/6528038/pexels-photo-6528038.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Custom Fit', 'Comfortable', 'Durable Material'],
      badge: 'Professional'
    },
    {
      name: 'Premium Oral Care Kit',
      description: 'Complete oral care package with toothpaste, mouthwash, and dental floss.',
      price: '$49.99',
      originalPrice: '$69.99',
      rating: 4.6,
      reviews: 124,
      image: 'https://images.pexels.com/photos/4269938/pexels-photo-4269938.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Complete Kit', 'Natural Ingredients', '3-Month Supply'],
      badge: 'Value Pack'
    },
    {
      name: 'Sensitivity Relief Gel',
      description: 'Professional-strength desensitizing gel for immediate tooth sensitivity relief.',
      price: '$29.99',
      originalPrice: '$39.99',
      rating: 4.5,
      reviews: 67,
      image: 'https://images.pexels.com/photos/6528039/pexels-photo-6528039.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Fast Acting', 'Long Lasting', 'Gentle Formula'],
      badge: 'New'
    },
    {
      name: 'Water Flosser Deluxe',
      description: 'Advanced water flosser with multiple pressure settings and specialized tips.',
      price: '$119.99',
      originalPrice: '$149.99',
      rating: 4.8,
      reviews: 178,
      image: 'https://images.pexels.com/photos/4269946/pexels-photo-4269946.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['10 Pressure Settings', 'Multiple Tips', 'Large Reservoir'],
      badge: 'Top Rated'
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Quality Guaranteed',
      description: 'All products are dentist-approved and meet the highest quality standards.'
    },
    {
      icon: Heart,
      title: 'Patient Recommended',
      description: 'Products recommended and used by our dental professionals daily.'
    },
    {
      icon: Zap,
      title: 'Fast Results',
      description: 'See noticeable improvements in your oral health within days.'
    }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Recommended Dental Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Maintain excellent oral health at home with our carefully selected, 
            professional-grade dental products that we trust and recommend to our patients.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <benefit.icon size={32} className="text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {product.badge}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{product.description}</p>
                
                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, featureIndex) => (
                      <span key={featureIndex} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'fill-current' : 'fill-gray-300'} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                
                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-gray-900">{product.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">{product.originalPrice}</span>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
                    <ShoppingCart size={16} />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Questions About Our Products?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Our dental team is here to help you choose the right products for your oral health needs. 
              Schedule a consultation to get personalized recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                Get Product Advice
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200">
                View All Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;