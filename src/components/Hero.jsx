import React, { useState } from 'react';
const Hero = () => {
  const [email, setEmail] = useState('');
  const handleClick = () => {
    console.log('User email', email);
  };
  return (
    <div>
      <section className='relative h-screen w-full'>
        <div className='absolute inset-0 bg-[url("https://www.get-licensed.co.uk/get-daily/wp-content/uploads/2019/08/apps.55787.9007199266246365.687a10a8-4c4a-4a47-8ec5-a95f70d8852d-1024x576.jpg")] bg-cover bg-center'></div>
        <div className='absolute inset-0 bg-black/65'></div>
        <div className='relative flex z-10 h-full flex-col items-center justify-center text-center px-4 pt-24 sm:pt-28'>
          {/* main-content */}
          <h1 className='mx-auto max-w-2xl text-3xl font-bold leading-tight text-white sm:max-w-3xl sm:text-4xl md:text-5xl lg:text-6xl '>
            Unlimited movies,TV shows, and more
          </h1>
          <p className='mt-4 text-lg text-gray-300 sm:text-xl'>
            Starts from 250.Cancel any time
          </p>
          <p className='mt-4 text-sm  text-gray-300 sm:text-base'>
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>
          <div className='mt-6 flex w-full max-w-xl flex-col  gap-3 sm:flex-row'>
            <input
              type='email'
              value={email}
              placeholder='Enter email'
              onChange={(e) => setEmail(e.target.value)}
              className='flex-1 rounded-md border border-gray-600 text-white bg-black/60  px-4 py-3 outline-none'
            />
            <button
              onClick={handleClick}
              className='w-auto rounded-md bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 sm:w-auto'
            >
              Get Started
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
