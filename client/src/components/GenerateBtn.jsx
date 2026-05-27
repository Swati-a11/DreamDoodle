import React, { useContext } from 'react';
import star from '../assets/star.jpeg';
import { motion } from 'motion/react';
import { AppContext } from '../context/AppContext.jsx';
import { useNavigate } from 'react-router-dom';

const GenerateBtn = () => {
  const { user, credit, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const onClickHandler = () => {
    if (!user) {
      setShowLogin(true);
      return;
    }

    if (credit <= 0) {
      navigate('/buy');
      return;
    }

    navigate('/result');
  };

  const buttonLabel = !user
    ? 'Login to Generate'
    : credit <= 0
    ? 'Buy Credits'
    : 'Generate Images';

  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="pb-16 text-center"
    >
      <h1 className="text-2xl md:text-3xl lg:text-4xl mt-4 font-semibold text-neutral-800 py-6">
        See the Magic, Try now
      </h1>

      <button
        onClick={onClickHandler}
        className="inline-flex items-center gap-2 px-12 py-3 rounded-full bg-black text-white m-auto hover:scale-105 transition-all duration-500"
      >
        {buttonLabel}
        <img src={star} alt="Star" className="h-6" />
      </button>
    </motion.div>
  );
};

export default GenerateBtn;

