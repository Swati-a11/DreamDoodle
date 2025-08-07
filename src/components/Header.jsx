import React from 'react';
import star from '../assets/star.jpeg'; // Import the image

const Header = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center my-20">
      {/* Top badge */}
      <div className="text-stone-500 inline-flex gap-2 bg-white px-6 py-1 rounded-full border border-stone-300">
        <p>Best text to image generator🫰🏻</p>
      </div>

      {/* Main heading */}
      <h1 className="text-4xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-10">
        Turn text into stunning<span className='text-teal-500'> images</span>
      </h1>
      <p className='text-stone-500 max-w-[300px] sm:max-w-[590px] mx-auto mt-4'>
        Generate high-quality images from your text prompts using our advanced AI technology.
      </p>
      <button className='sm:text-lg text-white bg-black w-auto px-4 py-2 flex items-center gap-2 rounded-full mt-6 hover:bg-gray-800 transition-all duration-300'>
        Generate Images
        <img className='h-5' src={star} alt="Star" />
      </button>
    </div>
  );
};

export default Header;
