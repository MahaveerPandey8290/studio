'use client';

import React, { createContext, useContext, useEffect } from 'react';

const ScrollContext = createContext(null);

export const useScroll = () => {
  return useContext(ScrollContext);
};

export const ScrollProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
      const windowHeight = window.innerHeight;
      revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 

    return () => {
      window.removeEventListener('scroll', revealOnScroll);
    };
  }, []);

  return <ScrollContext.Provider value={null}>{children}</ScrollContext.Provider>;
};
