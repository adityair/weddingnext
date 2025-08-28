"use client";
import dynamic from 'next/dynamic';
import NoSSR from './no-ssr';

// Dynamic import untuk Three.js components dengan loading yang lebih cepat
const ThreeCanvas = dynamic(() => import('./three-canvas'), {
  ssr: false,
  loading: () => (
    <div className="absolute top-0 left-0 w-full h-full bg-[#1f2d22] opacity-70 transition-opacity duration-300" />
  )
});

const Background = () => {
  return (
    <NoSSR fallback={
      <div className="absolute top-0 left-0 w-full h-full bg-[#1f2d22] opacity-70 transition-opacity duration-300" />
    }>
      <ThreeCanvas 
        speed={7}
        scale={1}
        color="#1f2d22"
        noiseIntensity={0.5}
        rotation={0}
      />
    </NoSSR>
  );
};

export default Background;
