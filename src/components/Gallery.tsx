import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const photos = [
    {
      id: 1,
      url: 'https://images.pexels.com/photos/8613315/pexels-photo-8613315.jpeg',
      title: 'Children Learning Together',
      description: 'Our students engaged in interactive learning activities'
    },
    {
      id: 2,
      url: 'https://images.pexels.com/photos/8613088/pexels-photo-8613088.jpeg',
      title: 'Volunteer Teaching Session',
      description: 'Dedicated volunteers helping children with their studies'
    },
    {
      id: 3,
      url: 'https://images.pexels.com/photos/8613102/pexels-photo-8613102.jpeg',
      title: 'Art and Creativity',
      description: 'Children expressing their creativity through art'
    },
    {
      id: 4,
      url: 'https://images.pexels.com/photos/7551667/pexels-photo-7551667.jpeg',
      title: 'Community Gathering',
      description: 'Our volunteers and community members coming together'
    },
    {
      id: 5,
      url: 'https://images.pexels.com/photos/8613212/pexels-photo-8613212.jpeg',
      title: 'Health Workshop',
      description: 'Teaching children about health and hygiene'
    },
    {
      id: 6,
      url: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg',
      title: 'Book Distribution',
      description: 'Distributing educational materials to children'
    },
    {
      id: 7,
      url: 'https://images.pexels.com/photos/8613254/pexels-photo-8613254.jpeg',
      title: 'Outdoor Learning',
      description: 'Learning activities in a natural environment'
    },
    {
      id: 8,
      url: 'https://images.pexels.com/photos/8612990/pexels-photo-8612990.jpeg',
      title: 'Group Activities',
      description: 'Children participating in group learning exercises'
    },
    {
      id: 9,
      url: 'https://images.pexels.com/photos/8613166/pexels-photo-8613166.jpeg',
      title: 'Individual Attention',
      description: 'One-on-one tutoring sessions'
    }
  ];

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev === null ? 0 : prev === 0 ? photos.length - 1 : prev - 1));
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Photo Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Capturing moments of joy, learning, and transformation from our various events and activities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={() => openModal(index)}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
                  <p className="text-sm opacity-90">{photo.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200"
            >
              <X className="h-8 w-8" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 text-white hover:text-gray-300 transition-colors duration-200"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 text-white hover:text-gray-300 transition-colors duration-200"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <div className="max-w-4xl max-h-full">
              <img
                src={photos[selectedImage].url}
                alt={photos[selectedImage].title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <div className="text-center mt-4 text-white">
                <h3 className="text-xl font-semibold mb-2">{photos[selectedImage].title}</h3>
                <p className="text-gray-300">{photos[selectedImage].description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;