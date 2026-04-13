'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

const photos = [
  {
    src: 'https://i.ibb.co/RkKZq7dY/1.jpg',
    alt: 'Тренировка на поле',
  },
  {
    src: 'https://i.ibb.co/TMHkGkc9/2.jpg',
    alt: 'Работа с учениками',
  },
  {
    src: 'https://i.ibb.co/9m9JBwf9/3.jpg',
    alt: 'Футбольные упражнения',
  },
  {
    src: 'https://i.ibb.co/h12Mqxt5/4.jpg',
    alt: 'Матч в Сочи',
  },
  {
    src: 'https://i.ibb.co/DfzWm23g/5.jpg',
    alt: 'Тренировочный процесс',
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="section">
      <div className="container">
        {/* Section title */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Галерея</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Моменты тренировок и футбольной жизни
          </p>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl aspect-[4/3] transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedPhoto(index)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-medium">{photo.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-50 bg-dark-950/95 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-primary-400 transition-colors"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Закрыть"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="relative w-full max-w-4xl aspect-video">
            <Image
              src={photos[selectedPhoto].src}
              alt={photos[selectedPhoto].alt}
              fill
              className="object-contain rounded-lg"
              unoptimized
            />
          </div>

          {/* Navigation */}
          {selectedPhoto > 0 && (
            <button
              className="absolute left-4 text-white hover:text-primary-400 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhoto(selectedPhoto - 1);
              }}
              aria-label="Предыдущее фото"
            >
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {selectedPhoto < photos.length - 1 && (
            <button
              className="absolute right-4 text-white hover:text-primary-400 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhoto(selectedPhoto + 1);
              }}
              aria-label="Следующее фото"
            >
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
