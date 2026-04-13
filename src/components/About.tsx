'use client';

import { useRef, useEffect, useState } from 'react';

const skills = [
  { name: 'Тренировка детей', level: 95 },
  { name: 'Техника футбола', level: 90 },
  { name: 'Тактика игры', level: 85 },
  { name: 'Физическая подготовка', level: 88 },
  { name: 'Мотивация и психология', level: 92 },
  { name: 'Работа в команде', level: 97 },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section">
      <div className="container">
        {/* Section title */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Обо мне</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Познакомьтесь с моим опытом и подходом к тренировкам
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Info cards */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🎂</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Возраст</h3>
                  <p className="text-gray-400">19 лет — молодой тренер с свежими идеями и энергией</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⚽</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Опыт в футболе</h3>
                  <p className="text-gray-400">10 лет — начал играть с 9 лет, prošёл путь от юноши до тренера</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Локация</h3>
                  <p className="text-gray-400">Сочи — тренировки проходят на све воздухе у моря круглый год</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">👦</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Мои ученики</h3>
                  <p className="text-gray-400">Дети от 6 лет — прививаю любовь к футболу с самого раннего возраста</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Skills */}
          <div className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-xl font-semibold text-white mb-8">Мои навыки</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                    <span className="text-sm font-medium text-primary-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 150 + 500}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">10+</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1">Лет опыта</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">50+</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1">Учеников</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">1000+</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1">Тренировок</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
