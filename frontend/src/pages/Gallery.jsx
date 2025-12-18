import React, { useState } from 'react';
import { X } from 'lucide-react';
import { galleryImages } from '../mock';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-black mb-4">Gallery</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            See what makes our Korean fried chicken so special. Fresh, crispy, and absolutely delicious.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage.url}
            alt={selectedImage.alt}
            className="max-w-full max-h-full rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Behind the Scenes Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16" style={{ backgroundColor: '#f5f5dc' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-black mb-6">Behind the Scenes</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Every piece of chicken is carefully prepared in our kitchen. We take pride in our double-frying technique 
            that creates our signature thin, crispy coating. Fresh ingredients, authentic recipes, and attention to 
            detail make every order special.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-semibold text-xl mb-3">Fresh Daily</h3>
              <p className="text-gray-700">
                We prepare our chicken fresh every day. No frozen meat, no shortcuts - just quality ingredients 
                and traditional techniques.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-semibold text-xl mb-3">All Boneless</h3>
              <p className="text-gray-700">
                Every piece is carefully deboned for easy eating. No greasy hands, no hassle - just pure enjoyment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;