// src/components/GameScreen.js
import React, { useRef, useEffect } from 'react';
import Phaser from 'phaser';
import GameScene from '../phaser/GameScene'; // Import GameScene của bạn
import './GameScreen.css';

function GameScreen({ onGoHome, onCorrectAnswer }) { // Nhận onGoHome từ App.js
  const gameContainerRef = useRef(null);
  const phaserGameInstance = useRef(null);

  useEffect(() => {
    if (phaserGameInstance.current) {
      return;
    }

    const config = {
      type: Phaser.AUTO,
      width: 1500,
      height: 700,
      parent: gameContainerRef.current,
      backgroundColor: '#000000',

      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [GameScene] // Chỉ có GameScene trong danh sách Scene
    };

    phaserGameInstance.current = new Phaser.Game(config);
    // Khởi động GameScene và TRUYỀN CALLBACK onGoHome vào cho nó
    phaserGameInstance.current.scene.start('game', {
        onGoHome: onGoHome, // <-- TRUYỀN onGoHome Ở ĐÂY
        onCorrect: onCorrectAnswer // Truyền onCorrectAnswer nếu bạn vẫn cần
    });

    return () => {
      if (phaserGameInstance.current) {
        phaserGameInstance.current.destroy(true);
        phaserGameInstance.current = null;
      }
    };
  }, [onGoHome, onCorrectAnswer]); // Dependencies cho useEffect

  return (
    <div className="game-screen-container">
      <div id="phaser-game-canvas-container" ref={gameContainerRef} />
    </div>
  );
}

export default GameScreen;