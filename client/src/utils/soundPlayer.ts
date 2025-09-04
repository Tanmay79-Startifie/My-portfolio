// Sound player utility
type SoundType = 'guitar' | 'piano' | 'drums' | 'vocals';

const soundFiles: Record<SoundType, string> = {
  guitar: '/sounds/guitar.mp3',
  piano: '/sounds/piano.mp3',
  drums: '/sounds/drums.mp3',
  vocals: '/sounds/vocals.mp3'
};

export const playSound = (type: SoundType) => {
  try {
    const audio = new Audio(soundFiles[type]);
    audio.volume = 0.5; // Set volume to 50%
    audio.play().catch(error => {
      console.error(`Error playing ${type} sound:`, error);
    });
  } catch (error) {
    console.error(`Error initializing ${type} sound:`, error);
  }
};
