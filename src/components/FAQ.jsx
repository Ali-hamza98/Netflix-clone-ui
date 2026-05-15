import React, { useState } from 'react';
import FAQItem from './FAQItem';
const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const handleToggle = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };
  const faqs = [
    {
      question: 'What is netflix ?',
      answer:
        'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price There is always something new to discover and new TV shows and movies are added every week.',
    },
    {
      question: 'How much does netflix costs?',
      answer:
        'Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from Rs 250 to Rs 1,100/month.',
    },
    {
      question: 'Where i can watch?',
      answer:
        'Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles,You can also download your favorite shows with the iOS or Android app. Use downloads to watch while you are on the go and without an internet connection. Take Netflix with you anywhere',
    },
    {
      question: 'How do I cancel',
      answer:
        'Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees - start or stop your account anytime',
    },
    {
      question: 'What I can watch on netflix',
      answer:
        'Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.',
    },
  ];
  return (
    <section className='bg-black py-12'>
      <div className='mx-auto max-w-5xl px-6 sm:px-10 lg:px-20'>
        <h2 className='mb-8 text-2xl font-bold text-white sm:text-3xl'>
          Frequently Asked Questions
        </h2>

        {faqs.map((item, index) => (
          <FAQItem
            key={index}
            question={item.question}
            answer={item.answer}
            isOpen={activeIndex === index}
            onClick={() => handleToggle(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
