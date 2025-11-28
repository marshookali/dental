import React from 'react';
import { Smile, Shield, Zap, Users, Heart, Star } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Smile,
      title: 'General Dentistry',
      description: 'Comprehensive oral health care including cleanings, fillings, crowns, and preventive treatments.',
      features: ['Regular Cleanings', 'Cavity Treatment', 'Root Canal Therapy', 'Dental Crowns'],
      price: 'From $150'
    },
    {
      icon: Star,
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile with veneers, whitening, bonding, and other aesthetic treatments.',
      features: ['Teeth Whitening', 'Porcelain Veneers', 'Dental Bonding', 'Smile Makeovers'],
      price: 'From $300'
    },
    {
      icon: Shield,
      title: 'Orthodontics',
      description: 'Straighten your teeth with traditional braces, clear aligners, and retainer therapy.',
      features: ['Traditional Braces', 'Clear Aligners', 'Retainer Therapy', 'Bite Correction'],
      price: 'From $2,500'
    },
    {
      icon: Zap,
      title: 'Oral Surgery',
      description: 'Advanced surgical procedures including extractions, implants, and corrective surgery.',
      features: ['Tooth Extractions', 'Dental Implants', 'Wisdom Teeth', 'Bone Grafting'],
      price: 'From $500'
    },
    {
      icon: Heart,
      title: 'Pediatric Dentistry',
      description: 'Specialized dental care for children and adolescents in a comfortable, friendly environment.',
      features: ['Child-Friendly Care', 'Preventive Treatments', 'Fluoride Applications', 'Sealants'],
      price: 'From $100'
    },
    {
      icon: Users,
      title: 'Emergency Care',
      description: '24/7 emergency dental services for urgent dental issues and pain management.',
      features: ['24/7 Availability', 'Pain Management', 'Trauma Treatment', 'Urgent Repairs'],
      price: 'From $200'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Comprehensive Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From routine cleanings to complex procedures, we offer a full range of dental services 
            using the latest technology and techniques to ensure optimal results.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <service.icon size={32} className="text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-lg font-semibold text-blue-600">{service.price}</span>
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="bg-blue-600 text-white rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Not Sure Which Service You Need?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our dental team. We'll assess your oral health 
              and recommend the best treatment plan for your specific needs.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;