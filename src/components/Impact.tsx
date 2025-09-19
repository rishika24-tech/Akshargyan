import React, { useState, useEffect, useRef } from 'react';
import { Users, BookOpen, Heart, Calendar } from 'lucide-react';

const Impact = () => {
  const [counters, setCounters] = useState({
    children: 0,
    funds: 0,
    volunteers: 0,
    events: 0
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const finalValues = {
    children: 1250,
    funds: 85000,
    volunteers: 180,
    events: 45
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounters({
        children: Math.floor(finalValues.children * progress),
        funds: Math.floor(finalValues.funds * progress),
        volunteers: Math.floor(finalValues.volunteers * progress),
        events: Math.floor(finalValues.events * progress)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);
  };

  const impactStats = [
    {
      icon: Users,
      value: counters.children,
      label: 'Children Educated',
      suffix: '+',
      color: 'from-blue-400 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    {
      icon: Heart,
      value: counters.funds,
      label: 'Funds Raised',
      prefix: '₹',
      suffix: '+',
      color: 'from-pink-400 to-pink-600',
      bgColor: 'from-pink-50 to-pink-100'
    },
    {
      icon: BookOpen,
      value: counters.volunteers,
      label: 'Active Volunteers',
      suffix: '+',
      color: 'from-green-400 to-green-600',
      bgColor: 'from-green-50 to-green-100'
    },
    {
      icon: Calendar,
      value: counters.events,
      label: 'Events Conducted',
      suffix: '+',
      color: 'from-purple-400 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100'
    }
  ];

  return (
    <section id="impact" ref={sectionRef} className="py-20 bg-gradient-to-b from-white to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Our Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Measuring success through the lives we've touched and the positive changes we've created in our community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {impactStats.map((stat, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br ${stat.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                  {stat.prefix}{stat.value.toLocaleString()}{stat.suffix}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Creating Lasting Change Together
            </h3>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              Every number represents a life touched, a dream nurtured, and a step towards a brighter future. 
              Join us in our mission to make education accessible to all.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
                Join Our Mission
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;