import React from 'react';

const Footer = () => {
  const footerLinks = [
    'FAQ',
    'Help Center',
    'Account',
    'Media Center',
    'Investor Relations',
    'Jobs',
    'Ways to Watch',
    'Terms of Use',
    'Privacy',
    'Cookie Preferences',
    'Corporate Information',
    'Contact Us',
  ];
  return (
    <footer className='bg-black py-12 text-gray-400'>
      <div className='mx-auto max-w-5xl px-5 sm:px-10 lg:px-20'>
        <p className='mb-6 text-sm'>Question?Contact us</p>
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4'>
          {footerLinks.map((link, index) => (
            <a key={index} href='#' className='text-sm hover:underline'>
              {link}
            </a>
          ))}
        </div>
        <div className='mt-8'>
          <select className='rounded-md border border-gray-600 bg-black px-4 py-2 text-sm text-white'>
            <option>Urdu</option>
            <option>English</option>
          </select>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
