import React from 'react';
import { BookOpen, Users, Heart, Award, Target, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: BookOpen,
      title: 'Education First',
      description: 'We believe education is the key to breaking the cycle of poverty and creating lasting change.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'Every child deserves love, support, and the opportunity to reach their full potential.',
      color: 'from-pink-400 to-pink-600'
    },
    {
      icon: Users,
      title: 'Community Unity',
      description: 'Together we can achieve more. Building strong communities through collective action.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Target,
      title: 'Focused Impact',
      description: 'Strategic initiatives designed to create measurable and sustainable positive change.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to maintaining high standards in all our educational programs and initiatives.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Creative approaches to education that make learning engaging and accessible for all.',
      color: 'from-indigo-400 to-purple-500'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            About Akshargyaan Society
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A passionate college initiative dedicated to transforming lives through education, 
            community engagement, and sustainable development programs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Akshargyaan Society was founded with a simple yet powerful vision: to ensure that 
              every child, regardless of their economic background, has access to quality education 
              and the opportunity to build a brighter future.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Through our dedicated volunteers, innovative teaching methods, and community partnerships, 
              we've been able to reach hundreds of underprivileged children and create lasting positive impact.
            </p>
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-2xl">
              <h4 className="font-semibold text-purple-800 mb-2">What We Do:</h4>
              <ul className="space-y-2 text-purple-700">
                <li>• Free educational programs for underprivileged children</li>
                <li>• Donation drives for educational materials and supplies</li>
                <li>• Volunteer recruitment and training programs</li>
                <li>• Community outreach and awareness campaigns</li>
              </ul>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-400 to-pink-400 p-8 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-white p-6 rounded-2xl">
                <div className="text-center space-y-4">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                    <BookOpen className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-800">Inspiring Change</h4>
                  <p className="text-gray-600">
                    Every small action creates ripples of positive change in our community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;