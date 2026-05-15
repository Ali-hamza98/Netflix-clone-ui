import React from 'react';

const Navbar = () => {
  return (
    <header className='absolute top-0 left-0 w-full z-50'>
      <div className=' flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:px-16'>
        <h2 className='text-3xl font-extrabold tracking-tight text-red-600 sm:text-4xl'>
          NETFLIX
        </h2>
        <button className='rounded-md bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700 sm:px-6 sm:text-base'>
          Sign In
        </button>
      </div>
    </header>
  );
};

export default Navbar;
