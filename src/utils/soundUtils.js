// Utility for playing hover sounds
let audioContext = null;

// Initialize audio context (browsers require user interaction first)
const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

// Play a gentle hover sound
export const playHoverSound = () => {
  try {
    const ctx = getAudioContext();
    
    // Create a pleasant, subtle hover sound
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    // Connect nodes
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Set frequency for a pleasant tone (around 800Hz)
    oscillator.frequency.setValueAtTime(800, ctx.currentTime);
    oscillator.type = 'sine'; // Sine wave for smooth sound
    
    // Create a quick fade in/out envelope
    const now = ctx.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.15, now + 0.01); // Quick fade in
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1); // Quick fade out
    
    // Play the sound
    oscillator.start(now);
    oscillator.stop(now + 0.1); // Very short duration (100ms)
    
  } catch (error) {
    // Silently fail if audio context can't be created
    // This can happen if the user hasn't interacted with the page yet
    console.debug('Audio context not available:', error);
  }
};

// Play a click sound (slightly different tone)
export const playClickSound = () => {
  try {
    const ctx = getAudioContext();
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Slightly higher frequency for click sound
    oscillator.frequency.setValueAtTime(1000, ctx.currentTime);
    oscillator.type = 'sine';
    
    const now = ctx.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.2, now + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    
    oscillator.start(now);
    oscillator.stop(now + 0.08);
    
  } catch (error) {
    console.debug('Audio context not available:', error);
  }
};
