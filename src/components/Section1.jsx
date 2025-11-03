import React from 'react';
import freeCaseEvaluation from '/src/assets/images/free-case-evaluation.png';

const Section1 = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
      <div className="space-y-4 md:space-y-6">
        <div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            I Am Here Because?
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
            <p className="text-base md:text-lg text-gray-700">I've Been Serousely Hurt</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
            <p className="text-base md:text-lg text-gray-700">I've Been In An Accident</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
            <p className="text-base md:text-lg text-gray-700">I Need a Personal Injury Lawyer Now!</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
            <p className="text-base md:text-lg text-gray-700">I've Been Hurt Due to Drugs, Recalls, Malpractice</p>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src="{freeCaseEvaluation}"
            alt="Free Case Evaluation"
            className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
};

export default Section1;