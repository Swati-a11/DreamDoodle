import React from "react";
import { motion } from "motion/react";

const stepsData = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-blue-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    ),
    placeholder: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAAIklEQVR4nO3BMQEAAAwCoNm/9F1hgAEAAAAAAAAAAAAA4NYC6gABjG2HoQAAAABJRU5ErkJggg==",
    title: "Step 1",
    description: "Write your text input",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-green-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v-9A2.25 2.25 0 015.25 5.25h13.5A2.25 2.25 0 0121 7.5v9a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 16.5z" />
      </svg>
    ),
    placeholder: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAAIklEQVR4nO3BMQEAAAwCoNm/9F1hgAEAAAAAAAAAAAAA4NYC6gABjG2HoQAAAABJRU5ErkJggg==",
    title: "Step 2",
    description: "AI processes your request",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-purple-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0-3-3m3 3 3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
      </svg>
    ),
    placeholder: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAAIklEQVR4nO3BMQEAAAwCoNm/9F1hgAEAAAAAAAAAAAAA4NYC6gABjG2HoQAAAABJRU5ErkJggg==",
    title: "Step 3",
    description: "Get a stunning image",
  },
];

const Steps = () => {
  return (
    <motion.div className="flex flex-col items-center justify-center text-center my-20"
    initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView= {{ opacity: 1, y: 0 }}
    viwewport={{ once: true }}>
      <h1 className="text-3xl sm:text-4xl font-semibold mb-2">How it works</h1>
      <p className="text-lg text-gray-600 mb-8">Transform words into stunning images</p>

      <div className="space-y-4 w-full max-w-3xl text-sm">
        {stepsData.map((item, index) => (
          <div key={index} className="flex items-center gap-4 p-5 px-8 bg-white/20 shadow-md border cursor-pointer hover:scale-[1.02] transition-all duration-300 rounded-lg">
            <div className="relative w-12 h-12 flex items-center justify-center">
              {/* Transparent placeholder */}
              <img src={item.placeholder} alt="" className="absolute inset-0 w-12 h-12" />
              {item.icon}
            </div>
            <div className="text-left">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Steps;
