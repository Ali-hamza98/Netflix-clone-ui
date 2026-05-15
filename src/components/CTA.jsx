import React, { useState } from 'react';

const CTA = () => {
  const [email, setEmail] = useState('');
  const handleClick = () => {
    console.log(email);
  };
  return (
    <section className='bg-black py-12'>
      <div className='mx-auto max-w-3xl px-6 text-center '>
        <p className='text-sm text-gray-300 sm:text-base'>
          Ready to watch?Enter your email to create or restart the membership
        </p>
        <div className='mt-6 flex flex-col items-center gap-4 sm:justify-center sm:flex-row'>
          <input
            type='email'
            placeholder='Enter Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='w-full rounded-md border border-gray-600 bg-black/60 px-6 py-3 text-white outline-none sm:w-auto sm:flex-1'
          />
          <button
            onClick={handleClick}
            className='w-auto rounded-md bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-800'
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
