import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-header-bg shadow-md bg-white">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
            <span className="text-2xl font-bold text-gray-800">Civisense</span>
          </Link>
        </div>
        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="text-nav-link-text hover:text-nav-link-hover transition duration-300 text-gray-800">
            Inicio
          </Link>
          <Link href="/about" className="text-nav-link-text hover:text-nav-link-hover transition duration-300 text-gray-800">
            Sobre nosotros
          </Link>
          <Link href="/mission" className="text-nav-link-text hover:text-nav-link-hover transition duration-300 text-gray-800">
            Misión
          </Link>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/login" className="text-nav-link-text hover:text-nav-link-hover transition duration-300 text-gray-800 border rounded-md px-4 py-2">
            Iniciar sesión
          </Link>
          <Link
            href="/register"
            className="bg-register-btn-bg text-register-btn-text px-4 py-2 rounded-md transition duration-300 text-gray-800"
          >
            Registrarse
          </Link>
        </div>
        <div className="md:hidden flex items-center">
          <button className="outline-none mobile-menu-button">
            <svg
              className="w-6 h-6 text-gray-500 hover:text-blue-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </div>
      <div className="hidden mobile-menu">
        <ul className="">
          <li className="active">
            <Link href="/" className="block text-sm px-2 py-4 text-white bg-blue-600 font-semibold">
              Inicio
            </Link>
          </li>
          <li>
            <Link href="/about" className="block text-sm px-2 py-4 hover:bg-blue-600 transition duration-300">
              Sobre nosotros
            </Link>
          </li>
          <li>
            <Link href="/mission" className="block text-sm px-2 py-4 hover:bg-blue-600 transition duration-300">
              Misión
            </Link>
          </li>
          <li>
            <Link href="/login" className="block text-sm px-2 py-4 hover:bg-blue-600 transition duration-300">
              Iniciar sesión
            </Link>
          </li>
          <li>
            <Link href="/register" className="block text-sm px-2 py-4 hover:bg-blue-600 transition duration-300">
              Registrarse
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;