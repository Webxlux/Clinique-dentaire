import React from 'react';

export const Logo: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className="flex items-center gap-3">
    <div className={`${light ? 'text-white' : 'text-primary'}`}>
      <svg className="size-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
      </svg>
    </div>
    <div>
      <h1 className={`${light ? 'text-white' : 'text-primary'} text-xl font-extrabold leading-none tracking-tight uppercase`}>MEYRIN</h1>
      <p className={`text-[10px] font-bold tracking-[0.2em] ${light ? 'text-white/50' : 'text-gray-500'} uppercase`}>Clinique Dentaire</p>
    </div>
  </div>
);