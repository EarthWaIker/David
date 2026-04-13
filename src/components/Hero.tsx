'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          {/* Text content */}
          <div className={`text-center lg:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-block mb-6 px-4 py-2 glass rounded-full">
              <span className="text-primary-400 text-sm font-medium">
                ⚽ Футбольный тренер из Сочи
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6">
              <span className="block text-white">Арутюнян</span>
              <span className="block gradient-text">Давид</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-10">
              10 лет в футболе. Обучаю детей от 6 лет игре, которую любят миллионы.
              <br className="hidden sm:block" />
              Передаю опыт, дисциплину и страсть к спорту.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-all hover:scale-105 glow"
              >
                Связаться со мной
              </a>
              <a
                href="#about"
                className="px-8 py-4 glass hover:bg-white/10 text-white font-semibold rounded-xl transition-all hover:scale-105"
              >
                Узнать больше
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-primary-400/10 rounded-3xl blur-2xl" />
              <Image
                src="https://sun9-16.userapi.com/s/v1/ig2/oOI5BaUC6up5p__dbebZ8mFgksoLVga2p48IudfP_jOEBgEaLDUuoKmhXGSG-qgtyMS5_0LIziv664bJHfFAsfCh.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,960x1280&from=bu&u=pzTCDZ6sVa8j9ol0QIqKavgYfgb37jy39tWPu4sKU0k&cs=960x0"
                alt="Арутюнян Давид"
                fill
                className="object-cover rounded-3xl border-2 border-primary-500/30"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m0 0V5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
