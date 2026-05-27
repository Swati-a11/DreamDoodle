import React from 'react';
import { motion } from "motion/react"
import {AppContext} from '../context/AppContext.jsx'
import { useNavigate } from "react-router-dom";
import { useContext } from 'react';
import star from '../assets/star.jpeg'; // Import the image
import sample_img_1 from '../assets/sample_img_1.png'; // Import the sample image
import sample_img_2 from '../assets/sample_img_2.jpeg';
const Header = () => {
  
  const{user, setShowLogin}= useContext(AppContext);
  const navigate = useNavigate();

const onClickHandler =() =>{
  if(user){
    navigate('/result')
  }else{
    setShowLogin(true);
  }


}

  return (
    <motion.div className="flex flex-col items-center justify-center text-center my-20"
    initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView= {{ opacity: 1, y: 0 }}
    viwewport={{ once: true }}>
      {/* Top badge */}
      <motion.div className="text-stone-500 inline-flex gap-2 bg-white px-6 py-1 rounded-full border border-stone-300"
      initial={{ opacity: 0, y: -20}}
    transition={{delay: 0.2, duration: 0.8 }}
    animate= {{ opacity: 1, y: 0 }}
    >
        <p>Best text to image generator🫰🏻</p>
      </motion.div>

      {/* Main heading */}
      <motion.h1 className="text-4xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-10"
      initial={{ opacity: 0 }}
    transition={{delay: 0.4, duration: 2 }}
    animate= {{ opacity: 1 }}>
        Turn text into stunning<span className='text-teal-500'> images</span>
      </motion.h1>
      <motion.p className='text-stone-500 max-w-[300px] sm:max-w-[590px] mx-auto mt-4'
      initial={{ opacity: 0, y: 20}}
    transition={{delay: 0.6, duration: 0.8 }}
    animate= {{ opacity: 1, y: 0 }}>
        Generate high-quality images from your text prompts using our advanced AI technology.
      </motion.p>
      <motion.button onClick={onClickHandler} className='sm:text-lg text-white bg-black w-auto px-4 py-2 flex items-center gap-2 rounded-full mt-6 hover:bg-gray-800 transition-all duration-300'
    whileHover={{ scale: 1.05 }}
    whileTap= {{ scale: 0.95 }}
     initial={{ opacity: 0}}
    transition={{default: {duration: 0.5},opacity: {delay: 0.8}}}
    animate= {{ opacity: 1}}>
        Generate Images
        <img className='h-5' src={star} alt="Star" />
      </motion.button>
      <motion.div 
      initial={{ opacity: 0}}
    transition={{delay:1, duration: 1}}
    animate= {{ opacity: 1}}
    className= 'flex flex-wrap justify-center mt-12 gap-3'>
        {Array(6).fill().map((_, index) => (
          <motion.img
          whileHover={{ scale: 1.05, duration:0.1}}
          
          src={index % 2===0 ? sample_img_1 : sample_img_2} alt="" key={index} width={70} className='rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10'/>
        ))}
      </motion.div>
      <motion.p 
      initial={{ opacity: 0}}
    transition={{delay:1.2, duration: 0.8}}
    animate= {{ opacity: 1}}
    className='my-2 text-neutral-600'> Generated images from DreamDoodle</motion.p>
    </motion.div>
  );
};

export default Header;
