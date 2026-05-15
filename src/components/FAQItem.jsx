import React from 'react';
const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className='mb-2'>
      {/* Question */}
      <button
        onClick={onClick}
        className='flex w-full items-center justify-between bg-[#2d2d2d] px-6 py-5 text-left text-white transition duration-300 hover:bg-[#3a3a3a]'
      >
        <span className='text-lg sm:text-xl'>{question}</span>

        <span className='text-2xl'>{isOpen ? '−' : '+'}</span>
      </button>

      {/* ✅ Answer (PUT YOUR CODE HERE) */}
      {isOpen && (
        <div className='bg-[#2d2d2d] px-6 pb-5 text-gray-300 transition duration-300 hover:bg-[#3a3a3a]'>
          {answer}
        </div>
      )}
    </div>
  );
};
export default FAQItem;
