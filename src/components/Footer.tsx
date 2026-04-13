import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-950 border-t border-gray-800">
      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and description */}
          <div>
            <Link href="#home" className="text-xl font-bold gradient-text inline-block mb-3">
              ДАВИД А.
            </Link>
            <p className="text-gray-500 text-sm">
              Футбольный тренер в Сочи. Обучаю детей от 6 лет игре, которую любят миллионы.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">Главная</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">Обо мне</a></li>
              <li><a href="#experience" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">Опыт</a></li>
              <li><a href="#gallery" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">Галерея</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">Контакты</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>📞 +7 918 908 68 59</li>
              <li>✉️ david_david_arutyunyan@mail.ru</li>
              <li>💬 @davo_06</li>
              <li>📍 Сочи, Россия</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-600 text-sm">
            © {currentYear} Давид Арутюнян. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
