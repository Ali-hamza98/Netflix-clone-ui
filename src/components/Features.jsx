import React from 'react';
import FeatureCard from './FeatureCard';
import { MdLiveTv } from 'react-icons/md';
import { IoMdDownload } from 'react-icons/io';
import { FaMobileScreenButton } from 'react-icons/fa6';
import { GiBabyFace } from 'react-icons/gi';

const Features = () => {
  const featuresArray = [
    {
      title: 'Enjoy on your TV',
      desc: 'Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more',
      icon: <MdLiveTv />,
    },
    {
      title: 'Download your shows to watch offline',
      desc: 'Save your favorites easily and always have something to watch',
      icon: <IoMdDownload />,
    },
    {
      title: 'Watch everywhere',
      desc: 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.',
      icon: <FaMobileScreenButton />,
    },
    {
      title: 'Create profiles for kids',
      desc: 'Send kids on adventures with their favorite characters in a space made just for them.',
      icon: <GiBabyFace />,
    },
  ];

  return (
    <section className='bg-black px-6 py-12 sm:px-10 md:px-16 lg:px-24'>
      <div className='mx-auto max-w-4xl'>
        <h2 className='mb-10 text-2xl font-bold text-white sm:text-3xl'>
          More reasons to join
        </h2>

        <div className='grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 xl:grid-cols-4'>
          {featuresArray.map((item, index) => (
            <FeatureCard
              key={index}
              title={item.title}
              desc={item.desc}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
