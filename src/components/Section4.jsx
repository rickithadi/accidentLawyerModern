import React from 'react';
import { Link } from 'react-router-dom';

const Section4 = () => {
  return (
    <div className="bg-white py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 md:space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">Car Accident Lawyers</h2>
          <p className="text-base md:text-lg text-gray-700">Car Accidents can happen to anyone and almost everyone experiences at least one car crash in their lifetime. What is most important when an accident occurs is to tend to your own physical recovery while we ensure that all of your expenses are covered. Car Accident Lawyer Champs has collected Millions for their clients and understand how to get payment for work missed and medical costs, as well as the maximum personal compensation that you're entitled to.</p>
          <div className="flex items-center space-x-4">
            <Link to="/car-accident-lawyers" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 focus:ring-4 focus:ring-primary/25 transition-all">
              Get Help
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section4;