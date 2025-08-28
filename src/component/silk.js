"use client"
import dynamic from 'next/dynamic';
import NoSSR from './no-ssr';

// Dynamic import untuk Three.js components dengan loading yang lebih cepat
const ThreeCanvas = dynamic(() => import('./three-canvas'), {
  ssr: false,
  loading: () => (
    <div className="absolute top-0 left-0 w-full h-full bg-[#1f2d22] opacity-70 transition-opacity duration-300" />
  )
});

const Silk = ({
  speed = 5,
  scale = 1,
  color = "#7B7481",
  noiseIntensity = 1.5,
  rotation = 0,
}) => {
  return (
    <NoSSR fallback={
      <div className="absolute top-0 left-0 w-full h-full bg-[#1f2d22] opacity-70 transition-opacity duration-300" />
    }>
      <ThreeCanvas 
        speed={speed} 
        scale={scale} 
        color={color} 
        noiseIntensity={noiseIntensity} 
        rotation={rotation} 
      />
    </NoSSR>
  );
};

export default Silk;
