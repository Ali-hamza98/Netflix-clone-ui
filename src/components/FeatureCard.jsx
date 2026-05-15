import React from 'react';

const FeatureCard = ({ title, desc, icon }) => {
  return (
    <div className='flex min-h-55 flex-col justify-between rounded-xl bg-linear-to-b from-[#1B1E3C] to-[#201221] p-6 text-white sm:min-h-62.5 lg:min-h-70'>
      <div>
        <h3 className='text-lg font-bold sm:text-xl'>{title}</h3>

        <p className='mt-3 text-sm text-gray-400'>{desc}</p>
      </div>

      <div className='mt-6 text-3xl self-end'>{icon}</div>
    </div>
  );
};

export default FeatureCard;
