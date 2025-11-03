import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-primary/10 via-white to-secondary/5 py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 md:space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Car Accident Lawyer Champs - Arizona Accident Lawyers
          </h1>
          <p className="text-xl md:text-2xl text-gray-700">
            <Link to="#site-content" className="text-primary hover:underline">
              Skip to the content
            </Link>
          </p>
          <div className="space-x-4">
            <a
              href="#"
              className="px-8 py-4 bg-primary text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Get Started
            </a>
            <a
              href="#"
              className="border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;