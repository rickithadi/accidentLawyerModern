import React from 'react';
import { Link } from 'react-router-dom';

const Section5 = () => {
  return (
    <div className="bg-white py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 md:space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Wrongful Death Attorneys
          </h2>
          <p className="text-base md:text-lg text-gray-700">
            Losing a loved one is one of the hardest things we experience in our
            lives. When they are lost due to an accident or another's
            negligence their death becomes even more difficult. Ensure that you
            receive both justice and the maximum compensation for your loss. Car
            Accident Lawyer Champs have experience dealing with all kinds of
            wrongful death cases including those involving: vehicles, workplace,
            medical, and defective products.
          </p>
          <div>
            <Link
              to="/wrongful-death-lawyers"
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 focus:ring-4 focus:ring-primary/25 transition-all"
            >
              Get help
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section5;