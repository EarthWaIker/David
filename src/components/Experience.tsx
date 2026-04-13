'use client';

import { useRef, useEffect, useState } from 'react';

const experiences = [
  {
    year: '2016',
    title: 'Начало пути',
    description: 'Начал заниматься футболом в возрасте 9 лет. Первые шаги на поле, любовь к игре с первого прикосновения к мячу.',
    icon: '⚽',
  },
  {
    year: '2018-2020',
    title: 'Развитие навыков',
    description: 'Углублённое изучение техники и тактики футбола. Участие в юношеских турнирах, получение первых тренерских знаний.',
    icon: '📈',
  },
  {
    year: '2021',
    title: 'Первые ученики',
    description: 'Начал тренировать детей в Сочи. Разработал собственную методику обучения для самых маленьких футболистов от 6 лет.',
    icon: '👦',
  },
  {
    year: '2022-2023',
    title: 'Рост и опыт',
    description: 'Расширение группы учеников, проведение интенсивных тренировок и футбольных лагерей. Работа с детьми разных возрастов.',
    icon: '🏆',
  },
  {
    year: '2024-2026',
    title: 'Сегодня',
    description: 'Продолжаю тренировать в Сочи, совершенствую методику обучения. Каждый ученик получает индивидуальный подход.',
    icon: '🌟',
  },
];

const philosophy = [
  {
    title: 'Индивидуальный подход',
    description: 'Каждый ребёнок уникален. Я нахожу подход к каждому ученику, учитывая его характер и способности.',
    icon: '🎯',
  },
  {
    title: 'Игра с удовольствием',
    description: 'Футбол — это радость. Я учу детей получать удовольствие от игры, а не воспринимать тренировки как обязанность.',
    icon: '😊',
  },
  {
    title: 'Дисциплина и уважение',
    description: 'Спорт воспитает характер. Дисциплина на поле превращается в ответственность в жизни.',
    icon: '🤝',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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
    <section id="experience" ref={sectionRef} className="section">
      <div className="container">
        {/* Section title */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Мой путь</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            От первого мяча до собственных учеников
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-24">
          {experiences.map((exp, index) => (
            <div
              key={exp.year}
              className={`relative flex items-start gap-6 mb-12 last:mb-0 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-primary-500 to-transparent" />
              )}
              
              {/* Icon */}
              <div className="w-12 h-12 bg-primary-500/20 border border-primary-500/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-xl">{exp.icon}</span>
              </div>

              {/* Content */}
              <div className="flex-1 glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
                <span className="text-primary-400 text-sm font-semibold">{exp.year}</span>
                <h3 className="text-lg font-semibold text-white mt-1 mb-2">{exp.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Моя философия</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {philosophy.map((item, index) => (
              <div
                key={item.title}
                className="glass rounded-2xl p-8 text-center hover:border-primary-500/30 transition-all hover:-translate-y-2"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="text-lg font-semibold text-white mb-3">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
