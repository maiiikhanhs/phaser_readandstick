// src/App.js
import React, { useState } from 'react';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen'; // GameScreen này sẽ bọc PhaserGame
import './App.css'; // Đảm bảo import App.css

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState(null);
  // const [score, setScore] = useState(0); // Có thể không cần nếu điểm chỉ hiển thị trong Phaser

  const handlePlay = (image) => {
    setBackgroundImage(image);
    setIsPlaying(true);
    // setScore(0); // Reset điểm khi bắt đầu game mới nếu bạn dùng state React
  };

  const handleGoHome = () => {
    setIsPlaying(false);
    setBackgroundImage(null);
  };

  // Callback này được GameScreen (Phaser game) gọi khi có đáp án đúng
  // Hiện tại điểm được quản lý và hiển thị trong Phaser.
  // Nếu bạn muốn React component biết điểm, bạn sẽ cập nhật state ở đây.
  const handleCorrectAnswer = () => {
    // setScore(prevScore => prevScore + 100);
  };

  return (
    <div className="App">
      {/* Đã xóa hoàn toàn thẻ <header> và các nội dung liên quan đến "Game đọc và chọn" và "Điểm:" */}
      <div className="game-container"> {/* Đây là container để căn giữa game */}
        {!isPlaying ? (
          <StartScreen onPlay={handlePlay} />
        ) : (
          <GameScreen
            backgroundImage={backgroundImage}
            onGoHome={handleGoHome}
            onCorrectAnswer={handleCorrectAnswer}
          />
        )}
      </div>
    </div>
  );
}

export default App;
