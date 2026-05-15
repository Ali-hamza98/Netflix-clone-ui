import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import MovieCard from './MovieCard';

const TrendingNow = () => {
  const movies = [
    {
      id: 1,
      rank: 1,
      title: 'Stranger Things',
      genre: 'Sci-Fi · Horror',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjCQyNPkIar1QCxDyf0Bhh5C1AZtvIVD8LYQ&s',
    },
    {
      id: 2,
      rank: 2,
      title: 'Wednesday',
      genre: 'Comedy · Mystery',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHDHsfLAMuUX0Cl58x5WWUzcAsUvTgaiwO0w&s',
    },
    {
      id: 3,
      rank: 3,
      title: 'Squid Game',
      genre: 'Thriller · Drama',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkFTEclBXDehzT6h8G8JeKXP1y2kw8RXjW8A&s',
    },
    {
      id: 4,
      rank: 4,
      title: 'Money Heist',
      genre: 'Action · Crime',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq2GkPBHKQc2-y26G9zgQnDoUHrW3NNnXHWw&s',
    },
    {
      id: 5,
      rank: 5,
      title: 'The Witcher',
      genre: 'Fantasy · Action',
      image:
        'https://m.media-amazon.com/images/M/MV5BOTQzMzNmMzUtODgwNS00YTdhLTg5N2MtOWU1YTc4YWY3NjRlXkEyXkFqcGc@._V1_.jpg',
    },
    {
      id: 6,
      rank: 6,
      title: 'Ozark',
      genre: 'Crime · Drama',
      image:
        'https://resizing.flixster.com/ybEIj9AiAe_7xPnelQAfSleG0cM=/fit-in/705x460/v2/https://resizing.flixster.com/3ko6zO6791p1QPOXHUI2eCwmHXQ=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvMDIyOTBmN2QtMzM0Yi00ODUxLWE0MWYtMmViYWJiOGViZjRkLmpwZw==',
    },
    {
      id: 7,
      rank: 7,
      title: 'Dark',
      genre: 'Sci-Fi · Thriller',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp_bENpN8S0GenzWI2aZU62ZYzJKUwg2NAEg&s',
    },
    {
      id: 8,
      rank: 8,
      title: 'Bridgerton',
      genre: 'Romance · Drama',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_DgwSnlnppZ3RWp6jIDHTSZ6uU5WChQ2rbQ&s',
    },
    {
      id: 9,
      rank: 9,
      title: 'Narcos',
      genre: 'Crime · Biography',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlDuF40zH7xRaoVFjvUu8U7HVIucB-OiM3ug&s',
    },
    {
      id: 10,
      rank: 10,
      title: 'The Crown',
      genre: 'Drama · History',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBuwMljamwpGHOLc5MDXZfoSbZyG7fiCnrPw&s',
    },
  ];

  // useRef to get direct access to the scrollable div
  const scrollRef = useRef(null);

  // Scroll left or right by 400px when arrow buttons are clicked
  const handleScroll = (direction) => {
    if (direction === 'left') {
      scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    } else {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section className='bg-black py-10 px-6 sm:px-10 lg:px-16'>
      {/* Section Heading */}

      <div className='mx-auto max-w-4xl'>
        <h2 className='mb-6 text-2xl font-bold text-white sm:text-3xl'>
          Trending Now
        </h2>

        {/* Outer wrapper — 'group' lets child elements react to hover on this div */}
        <div className='relative group'>
          {/* Left Scroll Button */}
          <button
            onClick={() => handleScroll('left')}
            className='absolute -left-5 top-1/2 -translate-y-1/2 z-30
                     flex h-10 w-10 items-center justify-center
                     rounded-full bg-black/80 border border-gray-600
                     text-white
                     opacity-0 group-hover:opacity-100
                     transition-opacity duration-300'
          >
            <FaChevronLeft size={13} />
          </button>

          {/* Scrollable Cards Row */}
          <div
            ref={scrollRef}
            className='flex gap-10 overflow-x-auto pb-4 px-2'
            style={{ scrollbarWidth: 'none' }}
          >
            {/* .map() loops over movies array and renders a MovieCard for each one */}
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                rank={movie.rank}
                title={movie.title}
                genre={movie.genre}
                image={movie.image}
              />
            ))}
          </div>

          {/* Right Scroll Button */}
          <button
            onClick={() => handleScroll('right')}
            className='absolute -right-5 top-1/2 -translate-y-1/2 z-30
                     flex h-10 w-10 items-center justify-center
                     rounded-full bg-black/80 border border-gray-600
                     text-white
                     opacity-0 group-hover:opacity-100
                     transition-opacity duration-300'
          >
            <FaChevronRight size={13} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrendingNow;
