import React from 'react';
import sample_img_1 from "../assets/sample_img_1.png"; // adjust path
import {motion} from "motion/react";
const Description = () => {
  console.log("Description component rendered");

  return (
    <motion.div className="flex flex-col items-center justify-center my-24 p-6 md:px-28 text-center "
    initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView= {{ opacity: 1, y: 0 }}
    viwewport={{ once: true }}>

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-semibold uppercase tracking-wide mb-2">
        CREATE AI IMAGES
      </h1>
      <p className="text-lg text-black-600 font-bold mt-2">
        Turn your imagination into visuals
      </p>

      {/* Image and Text Side by Side on md+ */}
      <div className="flex flex-col gap-5 md:gap-14 md:flex-row items-center">
        <img
          src={sample_img_1}
          alt="Sample 1"
          className="rounded-lg shadow-md max-w-sm w-full"
        />
        {/* Text to the right of image on md+ */}
        <div className="mt-6 max-w-2xl text-left md:mt-2">
          <p className="text-gray-700 leading-relaxed">
            Introducing the AI-Powered Text to Image Generator.  
            Unleash the power of AI to create stunning images from text descriptions.  
            Our cutting-edge technology generates unique and creative visuals based on your input,  
            allowing you to bring your ideas to life.
          </p>
          <p className='text-gray-700 leading-relaxed mt-2'>
            Experience the future of creativity with our AI image generator.
            Easily bring your imagination to life and create captivating visuals in seconds.
            Try it now and see the magic of AI in action.
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default Description;
