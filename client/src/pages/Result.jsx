import React, { useState, useContext } from 'react';
import { motion } from 'motion/react';
import sample_img_1 from '../assets/sample_img_1.png';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AppContext } from '../context/AppContext.jsx';
import { useNavigate } from 'react-router-dom';

const Result = () => {
  const { user, credit, setCredit, setShowLogin } = useContext(AppContext);
  const [image, setImage] = useState(sample_img_1);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const [hasGenerated, setHasGenerated] = useState(false);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.info('Please login to generate images.');
      setShowLogin(true);
      return;
    }

    if (credit <= 0) {
      toast.error('No credits left. Please buy more credits.');
      navigate('/buy');
      return;
    }

    if (!input.trim()) {
      toast.error('Enter a prompt to generate an image.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('/api/image/generate', {
        prompt: input.trim(),
      });

      const data = response.data;
      if (data.success) {
        setImage(data.image);
        setHasGenerated(true);
        setCredit(Number(data.creditBalance || 0));
        toast.success('Image generated successfully.');
      } else {
        toast.error(data.message || 'Image generation failed.');
      }
    } catch (error) {
      console.error('Generate error:', error);
      toast.error(
        error.response?.data?.message ||
          'Unable to generate image. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={onSubmitHandler}
      className="flex flex-col min-h-[90vh] justify-center items-center"
    >
      <div className="relative">
        <img src={image} alt="Generated artwork" className="max-w-sm rounded" />
        <span
          className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${
            loading
              ? 'w-full transition-all duration-[10s]'
              : 'w-0 transition-all duration-[10s]'
          }`}
        ></span>
      </div>

      <p className={loading ? 'mt-4 text-sm text-gray-700' : 'hidden'}>
        Generating image...
      </p>

      <div className="flex w-full max-w-xl bg-neutral-500 text-white text-sm p-4 mt-10 rounded-lg">
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type="text"
          placeholder="Describe what you want to generate"
          className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-300"
        />
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-all duration-300"
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      {hasGenerated && (
        <div className="flex gap-2 flex-wrap justify-center text-black text-sm p-0.5 mt-10 rounded-full cursor-pointer">
          <button
            type="button"
            onClick={() => setHasGenerated(false)}
            className="bg-transparent border text-black border-zinc-900 rounded-full px-5 py-2"
          >
            Generate Another
          </button>
          <a
            href={image}
            download="dreamdoodle-image.png"
            className="bg-transparent border text-black border-zinc-900 rounded-full px-5 py-2"
          >
            Download
          </a>
        </div>
      )}
    </motion.form>
  );
};

export default Result;

