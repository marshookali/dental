import React from 'react';
import { GraduationCap, Award, Users, Calendar } from 'lucide-react';

const ExperienceSection = () => {
  const timeline = [
    {
      year: '2009',
      title: 'Practice Founded',
      description: 'Dr. Sarah Johnson established DentalCare Pro with a vision to provide exceptional dental care.',
      icon: Calendar
    },
    {
      year: '2012',
      title: 'Advanced Certification',
      description: 'Completed advanced training in cosmetic dentistry and oral surgery procedures.',
      icon: GraduationCap
    },
    {
      year: '2015',
      title: 'Technology Upgrade',
      description: 'Invested in state-of-the-art digital imaging and laser dentistry equipment.',
      icon: Award
    },
    {
      year: '2018',
      title: 'Team Expansion',
      description: 'Added specialized orthodontist and pediatric dentist to our expert team.',
      icon: Users
    },
    {
      year: '2021',
      title: 'Facility Renovation',
      description: 'Completed major renovation to create a more comfortable and modern patient experience.',
      icon: Award
    },
    {
      year: '2024',
      title: '5000+ Patients',
      description: 'Celebrated treating over 5000 patients with a 98% satisfaction rate.',
      icon: Users
    }
  ];

  const doctors = [
    {
      name: 'Dr. Sarah Johnson',
      title: 'Lead Dentist & Founder',
      education: 'DDS from Harvard School of Dental Medicine',
      specialties: ['General Dentistry', 'Cosmetic Dentistry', 'Oral Surgery'],
      experience: '15+ years',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Michael Chen',
      title: 'Orthodontist',
      education: 'DDS, MS Orthodontics from UCLA',
      specialties: ['Orthodontics', 'Clear Aligners', 'Jaw Disorders'],
      experience: '12+ years',
      image: 'https://images.pexels.com/photos/6812522/pexels-photo-6812522.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Emily Rodriguez',
      title: 'Pediatric Dentist',
      education: 'DDS, Pediatric Residency from UCSF',
      specialties: ['Pediatric Dentistry', 'Preventive Care', 'Special Needs'],
      experience: '10+ years',
      image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Experience & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            With over 15 years of combined experience, our team brings extensive knowledge, 
            advanced training, and a commitment to excellence in every aspect of dental care.
          </p>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Our Journey</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-blue-200"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center z-10">
                    <item.icon size={16} className="text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="text-blue-600 font-bold text-lg mb-2">{item.year}</div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Meet Our Expert Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h4>
                  <p className="text-blue-600 font-medium mb-3">{doctor.title}</p>
                  <p className="text-sm text-gray-600 mb-4">{doctor.education}</p>
                  
                  <div className="mb-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Specialties:</h5>
                    <div className="flex flex-wrap gap-2">
                      {doctor.specialties.map((specialty, specialtyIndex) => (
                        <span key={specialtyIndex} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-gray-600 text-sm">{doctor.experience} experience</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;