import React, { useRef, useEffect } from 'react';
import './StartScreen.css'; 
import bgMusic from '../assets/background_music.mp3';
import gameBackground from '../assets/game_background.png'; 
import titleImage from '../assets/readandtick.png'; 
import playButtonImage from '../assets/play.png'; 

function StartScreen({ onPlay }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.loop = true;
      audio.volume = 1;
      audio.play().catch(() => {
        console.log("⚠️ Autoplay bị chặn, nhạc sẽ phát khi người dùng click.");
      });
    }
  }, []);

  const handlePlayClick = () => {
    // Nếu autoplay bị chặn, thì lúc click nút PLAY sẽ phát nhạc
    const audio = audioRef.current;
    if (audio && audio.paused) {
      audio.play();
    }
    onPlay();
  };

  return (
    <div className="start-screen" style={{ backgroundImage: `url(${gameBackground})` }}>
      <audio ref={audioRef} src={bgMusic} preload="auto" />

      <div className="start-screen-overlay">
        <img
          src={titleImage}
          alt="Read and Stick"
          className="game-title-image slide-in-right"
        />

        <img
          src={playButtonImage}
          alt="Play Button"
          className="play-button-image pulse-effect"
          onClick={handlePlayClick}
        />
      </div>
    </div>
  );
}

export default StartScreen;
