import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-white/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-primary">
          Car Accident Lawyer Champs - Arizona Accident Lawyers
        </Link>
        <nav className="hidden md:flex items-center space-x-8 text-gray-700 hover:text-primary transition-colors duration-200">
          <NavLink to="/skip-to-content" className="text-sm">
            Skip to the content
          </NavLink>
          <NavLink to="/" className="text-sm">
            Car Accident Lawyer Champs
          </NavLink>
          <NavLink to="/about" className="text-sm">
            About Us
          </NavLink>
          <NavLink to="/practice-areas" className="text-sm">
            Practice Area
          </NavLink>
          <NavLink to="/car-accident-lawyers" className="text-sm">
            Car Accident Lawyer
          </NavLink>
          <NavLink to="/motorcycle-accident-lawyers" className="text-sm">
            Motorcycle Accident Lawyer
          </NavLink>
          <NavLink to="/personal-injury-lawyers" className="text-sm">
            Personal Injury Lawyers
          </NavLink>
          <NavLink to="/truck-accident-lawyers" className="text-sm">
            Truck Accident Lawyers
          </NavLink>
        </nav>
        <button className="md:hidden bg-primary text-white p-2 rounded-md shadow-md hover:bg-primary/90 focus:ring-4 focus:ring-primary/25 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-80 bg-white shadow-xl transform transition-transform duration-300 translate-x-full">
        <div className="p-6 flex flex-col space-y-4">
          <NavLink to="/skip-to-content" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            Skip to the content
          </NavLink>
          <NavLink to="/" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            Car Accident Lawyer Champs
          </NavLink>
          <NavLink to="/about" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            About Us
          </NavLink>
          <NavLink to="/practice-areas" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            Practice Area
          </NavLink>
          <NavLink to="/car-accident-lawyers" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            Car Accident Lawyer
          </NavLink>
          <NavLink to="/motorcycle-accident-lawyers" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            Motorcycle Accident Lawyer
          </NavLink>
          <NavLink to="/personal-injury-lawyers" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            Personal Injury Lawyers
          </NavLink>
          <NavLink to="/truck-accident-lawyers" className="text-sm text-gray-700 hover:text-primary transition-colors duration-200">
            Truck Accident Lawyers
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;