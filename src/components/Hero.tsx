import React, { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import 'boxicons/css/boxicons.min.css';

const SnapCard = ({ title, img }) => {
  const nodeRef = useRef(null);
  
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const handleStart = () => {
    setIsDragging(true);
  };

  const handleStop = () => {
    setIsDragging(false);
    setPosition({ x: 0, y: 0 });
  };

  const handleDrag = (e, data) => {
    setPosition({ x: data.x, y: data.y });
  };

  return (
    <Draggable
      nodeRef={nodeRef}
      position={position}
      onStart={handleStart}
      onDrag={handleDrag}
      onStop={handleStop}
    >
      <div 
        ref={nodeRef}
        className={`
          relative w-36 h-48 sm:w-44 sm:h-60 lg:w-48 lg:h-64 
          bg-white rounded-xl shadow-lg overflow-hidden cursor-grab active:cursor-grabbing
          ${!isDragging ? "transition-transform duration-500 ease-out" : ""} 
        `}
      >
        <div className="h-full w-full pointer-events-none select-none">
          <img 
            src={img} 
            alt={title} 
            className="h-full w-full object-cover"
            draggable="false" 
          />
        </div>
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-3 pointer-events-none">
          <p className="text-white font-medium text-sm">{title}</p>
        </div>
      </div>
    </Draggable>
  );
};

const heroCards = [
  { id: 1, title: "Birthdays", img: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&q=80" },
  { id: 2, title: "Travel", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=400&q=80" },
  { id: 3, title: "Anniversary", img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=400&q=80" },
  { id: 4, title: "Surprise", img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=400&q=80" },
];

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)] overflow-hidden">
      
      <div className="max-w-xl ml-[5%] z-10 mt-[20%] md:mt-[10%] lg:mt-0 px-4 lg:px-0">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider my-4 text-white">
          Turn Moments into<br /> 
          <span className='bg-gradient-to-r from-pink-300 to-pink-400 bg-clip-text text-transparent'>
            Memories.
          </span> 
        </h2>
        <p className="text-base sm:text-lg text-gray-400 max-w-[25rem] lg:max-w-[30rem] my-8">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Create beautiful gifts for your loved ones instantly.
        </p>
        <div className='relative w-full sm:w-48 h-10'> 
          <button className="bg-white text-black text-xl py-2 px-4 rounded-md border-none transition-all duration-500 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] cursor-pointer flex items-center gap-2">
            <i className='bx bx-gift'></i> SEND A GIFT
          </button>
        </div>  
      </div>

      <div className="flex-1 flex justify-center lg:justify-end items-center mt-16 lg:mt-0 lg:mr-[5%] pb-10 lg:pb-0">
        <div className="grid grid-cols-2 gap-4 lg:gap-6">
          {heroCards.map((card) => (
            <div key={card.id} className="relative z-20"> 
              <SnapCard title={card.title} img={card.img} />
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}

export default Hero;