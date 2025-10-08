import React, { useState } from 'react';

const SortByMenu = () => {
  // The different options for sorting
  const sortOptions = [
    'Relevance',
    'Popularity',
    'Price-- low to high',
    'Price-- High to Low',
    'Newest first',
  ];

  // State to keep track of the currently active sort option
  const [activeSort, setActiveSort] = useState('Relevance');

  return (
    // A parent div to contain the sort options and the divider line below it
    <div>
      <div className="flex items-center gap-[29px] font-Inter relative">
        {/* Use standard Tailwind classes for font size, weight, and color */}
        <span className="text-xs top-[132px] h-[15px] font-Inter left-[237px] font-bold text-[#000000]">Sort by</span>
        
        {/* This container correctly uses space-x to separate the buttons */}
        <div className="flex items-center space-x-6">
          {sortOptions.map((option) => (
            <button
              key={option}
              onClick={() => setActiveSort(option)}
              // Adjusted font weight for active state to be bold
              className={` text-[12px]  ${
                activeSort === option
                  ? ' text-[#000000] border-b-2 border-[#000000]'
                  : 'font-normal text-[#000000]'
              }`}
            >
              {option.replace('--', ' -- ')}
            </button>
          ))}
        </div>
      </div>
      {/* The divider line is now part of this component */}
      <div className=" w-[900px]  top-[152px]  left-[237px] border border-solid border-[#E0E0E0]  " ></div>
    </div>
  );
};

export default SortByMenu;

