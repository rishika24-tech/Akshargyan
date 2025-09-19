import React from 'react';
import { Heart, BookOpen, Utensils, Stethoscope, GraduationCap, Gift } from 'lucide-react';

const Donation = () => {
  const donationOptions = [
    {
      icon: BookOpen,
      title: 'Educational Materials',
      amount: '₹500',
      description: 'Provide books, notebooks, and stationery for 5 children',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Utensils,
      title: 'Nutritious Meals',
      amount: '₹1,000',
      description: 'Feed 10 children for a week with healthy meals',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: GraduationCap,
      title: 'School Fees',
      amount: '₹2,500',
      description: 'Support one child\'s education for a full term',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Stethoscope,
      title: 'Health Checkup',
      amount: '₹750',
      description: 'Provide basic health screening for 10 children',
      color: 'from-pink-400 to-pink-600'
    }
  ];

  const impactStories = [
    {
      name: 'Priya',
      age: 12,
      story: 'With your support, Priya learned to read and now dreams of becoming a teacher.',
      image: 'https://images.pexels.com/photos/8613254/pexels-photo-8613254.jpeg'
    },
    {
      name: 'Arjun',
      age: 10,
      story: 'Arjun\'s math skills improved dramatically with the help of our volunteer tutors.',
      image: 'https://images.pexels.com/photos/8613088/pexels-photo-8613088.jpeg'
    },
    {
      name: 'Meera',
      age: 9,
      story: 'Through art classes, Meera discovered her creativity and gained confidence.',
      image: 'https://images.pexels.com/photos/8613102/pexels-photo-8613102.jpeg'
    }
  ];

  return (
    <section id="donation" className="py-20 bg-gradient-to-b from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Make a Donation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your generous contribution helps us provide quality education, nutritious meals, 
            and essential resources to children who need them most.
          </p>
        </div>

        {/* Donation Options */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {donationOptions.map((option, index) => (
            <div
              key={index}
              className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${option.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                <option.icon className="h-8 w-8 text-white" />
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{option.title}</h3>
                <div className="text-3xl font-bold text-purple-600 mb-3">{option.amount}</div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{option.description}</p>
                
                <button className={`w-full bg-gradient-to-r ${option.color} text-white py-2 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity duration-300`}>
                  Donate Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Amount Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-16">
          <div className="text-center mb-8">
            <Gift className="h-16 w-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 text-white" />
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Choose Your Impact</h3>
            <p className="text-gray-600 text-lg">
              Every rupee counts and makes a difference in a child's life. Choose an amount that feels right for you.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="flex flex-wrap gap-3 justify-center mb-6">
              {['₹200', '₹500', '₹1000', '₹2500', '₹5000'].map((amount) => (
                <button
                  key={amount}
                  className="px-6 py-3 border-2 border-purple-300 text-purple-600 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300"
                >
                  {amount}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <input
                type="number"
                placeholder="Enter custom amount"
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-full text-center text-lg focus:border-purple-500 focus:outline-none transition-colors duration-300"
              />
            </div>

            <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-8 rounded-full font-semibold text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center space-x-2">
              <Heart className="h-6 w-6" />
              <span>Donate with Love</span>
            </button>
          </div>
        </div>

        {/* Impact Stories */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Stories of Impact
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {impactStories.map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">
                    {story.name}, {story.age} years old
                  </h4>
                  <p className="text-gray-600 leading-relaxed">"{story.story}"</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-8 text-center">
            <h4 className="text-3xl font-bold text-white mb-4">
              Your Donation Creates These Stories
            </h4>
            <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
              Every contribution helps us write new success stories and transform lives. 
              Be part of this incredible journey of change and hope.
            </p>
            <button className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
              Start Your Impact Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donation;