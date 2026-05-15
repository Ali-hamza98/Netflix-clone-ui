import React from 'react';

const Divider = () => {
  return (
    <div className='relative w-full h-20 overflow-hidden bg-black'>
      <svg
        viewBox='0 0 1200 80'
        preserveAspectRatio='none'
        className='absolute top-0 left-0 w-full h-full'
      >
        <defs>
          <radialGradient id='glowBg' cx='50%' cy='100%' r='60%'>
            <stop offset='0%' stopColor='#1a0a3a' />
            <stop offset='100%' stopColor='#0a0a12' stopOpacity='0' />
          </radialGradient>
          <linearGradient id='arcGrad' x1='0%' y1='0%' x2='100%' y2='0%'>
            <stop offset='0%' stopColor='#ff2d78' />
            <stop offset='30%' stopColor='#cc1040' />
            <stop offset='50%' stopColor='#880020' />
            <stop offset='70%' stopColor='#cc1040' />
            <stop offset='100%' stopColor='#ff2d78' />
          </linearGradient>
          <filter id='lineGlow' x='-5%' y='-200%' width='110%' height='500%'>
            <feGaussianBlur stdDeviation='2' result='blur' />
            <feMerge>
              <feMergeNode in='blur' />
              <feMergeNode in='SourceGraphic' />
            </feMerge>
          </filter>
        </defs>
        <ellipse
          cx='600'
          cy='80'
          rx='700'
          ry='100'
          fill='url(#glowBg)'
          opacity='0.95'
        />
        <path
          d='M -20,72 Q 600,-10 1220,72'
          fill='none'
          stroke='url(#arcGrad)'
          strokeWidth='1.5'
          filter='url(#lineGlow)'
        />
      </svg>
    </div>
  );
};

export default Divider;
