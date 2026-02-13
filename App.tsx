import React, { useState, useEffect, useRef } from 'react';
import { EnterScreen } from './components/EnterScreen';
import { MainContent } from './components/MainContent';
import { CustomCursor } from './components/CustomCursor';
import { NoiseOverlay } from './components/NoiseOverlay';
import { AudioPlayer } from './components/AudioPlayer';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleEnter = () => {
    setHasEntered(true);
    setIsPlaying(true);
  };

  return (
    <div className="relative min-h-screen w-full bg-void text-mist overflow-hidden font-sans selection:bg-white selection:text-black">
      <CustomCursor />
      <NoiseOverlay />
      
      <div className={`transition-opacity duration-[2000ms] ease-in-out ${hasEntered ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        {!hasEntered && <EnterScreen onEnter={handleEnter} />}
      </div>

      <div className={`transition-opacity duration-[3000ms] delay-1000 ease-in-out ${hasEntered ? 'opacity-100' : 'opacity-0 pointer-events-none absolute top-0 left-0 w-full'}`}>
        {hasEntered && <MainContent />}
      </div>

      <AudioPlayer isPlaying={isPlaying} />
    </div>
  );
}