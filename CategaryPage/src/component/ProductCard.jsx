import React from 'react';
import { Star } from 'lucide-react'; // Assuming lucide-react is installed

const ProductCard = ({ product }) => {
  const {
    imageUrl,
    rating,
    level,
    title,
    minOrder,
    price,
    location,
    sellerExperience,
  } = product;

  return (
    // Main card container with new, smaller dimensions
    <div className="w-[219px] h-[325px] bg-white  overflow-hidden font-Inter flex flex-col gap-[16px] mt-[27px]">
      
      {/* Product Image and Overlay Badges */}
      {/* Reduced image height to fit the even smaller card */}
      <div className="relative w-full h-[150px] flex-shrink-0">
        <img
          src={imageUrl}
          alt={title}
          className="w-[219px] h-[171px] object-cover rounded-[20px]" 
        />
        
        {/* Badges container */}
        <div className="absolute bottom-1.5 left-1.5 right-1.5 flex justify-between items-center">
          <span className="bg-black/60 text-white text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Star size={10} className="fill-yellow-400 text-yellow-400" />
            {rating}
          </span>
          
          <span className="bg-black/60 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            Level {level}
          </span>
        </div>
      </div>

      {/* Product Details Section */}
      {/* Further reduced padding and margins */}
      <div className="h-[103px] w-[219px] gap-[6px] flex flex-col flex-1">
        <h3 className="w-[200px] h-[50px] font-Inter mt-[8px] text-sm font-bold text-[#000000] leading-[150%] " title={title}> 
          {title}
          {/*if the title like this "Premium Smartphone- lateral phone....." -> used in css "truncate" */}
        </h3>
        
        <p className="text-xs text-gray-500 mt-0.5">
          Min Order : {minOrder} pieces
        </p>
        
        {/* Further reduced font size for price */}
        <p className="text-sm font-Inter font-bold text-gray-900 my-0.5">
          {price}
        </p>
        
        <p className="text-xs text-gray-500 mb-1.5">
          {location} • {sellerExperience} yrs
        </p>
      </div>

      {/* Action Buttons Container - pushed to the bottom */}
        <div className="flex space-x-1.5 mt-auto">
          <button className="h-[30px] flex-1 border-[1px] border-[#006727] text-[#006727] font-Inter  text-[9.6px] py-1 rounded-lg hover:bg-green-50 transition-colors duration-200 ">
            Chat on whatsapp
          </button>
          
          <button className="h-[30px] flex-1 bg-black text-white font-medium font-Inter text-[9.6px] py-1 rounded-lg hover:bg-gray-800 transition-colors duration-200">
            Buy Now
          </button>
        </div>
    </div>
  );
};

export default ProductCard;