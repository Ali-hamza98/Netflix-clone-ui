import React, { useState } from 'react';

const MovieCard = ({ rank, title, genre, image }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className='relative shrink-0 w-56 cursor-pointer'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className='absolute -left-4 bottom-0 z-10 text-8xl font-extrabold text-gray-700 select-none leading-none'>
        {rank}
      </span>

      <div
        className={`relative ml-5 overflow-hidden rounded-md transition-transform duration-300 ${
          isHovered ? 'scale-110 z-20' : 'scale-100 z-0'
        }`}
      >
        <img
          src={image}
          alt={title}
          className='h-72 w-full object-cover'
          onError={(e) => {
            e.currentTarget.src = `https://placehold.co/160x192/1a1a1a/ffffff?text=${title}`;
          }}
        />

        {isHovered && (
          <div className='absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/50 to-transparent p-3'>
            <p className='text-sm font-bold text-white'>{title}</p>
            <p className='text-xs text-gray-400'>{genre}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
