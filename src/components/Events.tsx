import React from 'react';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

const Events = () => {
  const events = [
    {
      id: 1,
      title: 'Annual Education Fair 2024',
      date: 'March 15, 2024',
      time: '10:00 AM - 4:00 PM',
      location: 'Community Center',
      attendees: 250,
      description: 'A grand celebration of learning with educational games, book distribution, and interactive workshops for children.',
      image: 'https://images.pexels.com/photos/8613315/pexels-photo-8613315.jpeg',
      status: 'upcoming',
      color: 'from-blue-400 to-purple-500'
    },
    {
      id: 2,
      title: 'Volunteer Training Workshop',
      date: 'February 28, 2024',
      time: '2:00 PM - 5:00 PM',
      location: 'College Auditorium',
      attendees: 85,
      description: 'Comprehensive training session for new volunteers covering teaching methods and child psychology.',
      image: 'https://images.pexels.com/photos/7551667/pexels-photo-7551667.jpeg',
      status: 'upcoming',
      color: 'from-green-400 to-teal-500'
    },
    {
      id: 3,
      title: 'Book Donation Drive',
      date: 'January 20, 2024',
      time: 'All Day',
      location: 'Multiple Locations',
      attendees: 150,
      description: 'Successfully collected over 500 books and educational materials for underprivileged children.',
      image: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg',
      status: 'completed',
      color: 'from-pink-400 to-rose-500'
    },
    {
      id: 4,
      title: 'Winter Learning Camp',
      date: 'December 15-25, 2023',
      time: '9:00 AM - 3:00 PM',
      location: 'Local School',
      attendees: 120,
      description: 'A 10-day intensive learning program covering basic literacy, numeracy, and creative arts.',
      image: 'https://images.pexels.com/photos/8613088/pexels-photo-8613088.jpeg',
      status: 'completed',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      id: 5,
      title: 'Health & Hygiene Workshop',
      date: 'November 10, 2023',
      time: '11:00 AM - 2:00 PM',
      location: 'Community Hall',
      attendees: 90,
      description: 'Educational session on personal hygiene, nutrition, and basic health practices for children.',
      image: 'https://images.pexels.com/photos/8613212/pexels-photo-8613212.jpeg',
      status: 'completed',
      color: 'from-indigo-400 to-blue-500'
    },
    {
      id: 6,
      title: 'Art & Creativity Festival',
      date: 'October 5, 2023',
      time: '1:00 PM - 6:00 PM',
      location: 'City Park',
      attendees: 200,
      description: 'A vibrant celebration of creativity featuring art competitions, music performances, and cultural activities.',
      image: 'https://images.pexels.com/photos/8613102/pexels-photo-8613102.jpeg',
      status: 'completed',
      color: 'from-purple-400 to-pink-500'
    }
  ];

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Our Events
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our impactful events and initiatives that bring communities together 
            for education and positive change.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-white text-sm font-medium ${
                  event.status === 'upcoming' 
                    ? 'bg-green-500' 
                    : 'bg-blue-500'
                }`}>
                  {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                </div>
                <div className={`absolute inset-0 bg-gradient-to-t ${event.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
                
                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>{event.attendees} participants</span>
                  </div>
                </div>

                <button className={`w-full bg-gradient-to-r ${event.color} text-white py-2 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity duration-300`}>
                  {event.status === 'upcoming' ? 'Register Now' : 'View Details'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;