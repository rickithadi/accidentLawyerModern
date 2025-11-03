import React from 'react';
import { Link } from 'react-router-dom';

const Section2 = () => {
  return (
    <div id="section-1" className="bg-gray-100 py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 md:space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Car Accident Lawyer Champs - Arizona Accident Lawyers
          </h1>
          <p className="text-base md:text-lg text-gray-700">
            When an accident occurs it can be devastating for both the victim as well as their family. We know how important it is to you that not only are your bills covered while you're in recovery but also that your family is taken care of. With a long track record of success Car Accident Lawyer Champs have no problem going after the big insurance companies so that you get justice and the maximum possible compensation! We want you to know that we are on your side, which is why we offer <Link to="/contact" className="text-primary hover:underline">free information</Link> about your case as well as taking on the vast majority of cases on contingency basis(No recovery – No fee).
          </p>
          <p className="text-base md:text-lg text-gray-700">
            At Car Accident Lawyer Champs, we have some of the most talented and caring lawyers serving all of Arizona. Each and every accident attorney on our team has the ability to deal with every kind of accident related case. Our accident lawyers have settled 95% of their cases out of court. Our combined experience makes us stand out among other law firms. We have the expertise and capability to handle any auto accident, personal injury, truck accident, car accident, or wrongful death case. Our accident lawyers have collected millions of dollars on behalf of our clients in the last ten years alone.<span className="text-primary hover:underline">*_[Read More](https://accidentlawyers-arizona.com/about-us)_</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Section2;