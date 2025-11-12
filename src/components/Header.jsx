import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          Hope Lives
        </Link>
        <ul className="flex gap-8 list-none">
          <li>
            <a href="#about" className="text-gray-700 font-medium hover:text-primary transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#process" className="text-gray-700 font-medium hover:text-primary transition-colors">
              Process
            </a>
          </li>
          <li>
            <a href="#impact" className="text-gray-700 font-medium hover:text-primary transition-colors">
              Impact
            </a>
          </li>
          <li>
            <a href="#contact" className="text-gray-700 font-medium hover:text-primary transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
