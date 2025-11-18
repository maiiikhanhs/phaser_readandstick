
import Phaser from 'phaser';

// Phaser assets
import gameBackground from '../assets/game_background.png';
import questionFrame from '../assets/question_frame.png';
import answerBox from '../assets/answer_box.png';
import soundIcon from '../assets/sound_icon.png';
import soundIconMute from '../assets/sound_icon_mute.png';
import seaImage from '../assets/sea.png';
import sailImage from '../assets/sail.png';
import sandImage from '../assets/sand.png';

import starOn from '../assets/star_on.png';
import btnHome from '../assets/btn_home.png';
import btnReplay from '../assets/btn_replay.png';
import btnNext from '../assets/btn_next.png';
import popupBg from '../assets/popup_bg.png';

// Audio
import bgMusic from '../assets/background_music.mp3';
import correctSound from '../assets/correct.mp3';
import failSound from '../assets/fail.mp3';

// Quiz content rendered inside the Phaser scene
const questions = [
  {
    key: 'sea',
    image: seaImage,
    answers: [
      { text: "a. Let's look at the sail!", value: 'sail' },
      { text: "b. Let's look at the sea!", value: 'sea' }
    ],
    correct: 'sea'
  },
  {
    key: 'sail',
    image: sailImage,
    answers: [
      { text: "a. Let's look at the sail!", value: 'sail' },
      { text: "b. Let's look at the lake!", value: 'lake' }
    ],
    correct: 'sail'
  },
  {
    key: 'sand',
    image: sandImage,
    answers: [
      { text: "a. Let's look at the sand!", value: 'sand' },
      { text: "b. Let's look at the sea!", value: 'sea' }
    ],
    correct: 'sand'
  }
];

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('game');
    // React callbacks set during init()
    this.onCorrectAnswer = () => {};
    this.onGoHome = () => {};
    // Scene references populated in create()
    this.scoreText = null;
    this.questionImageDisplay = null;
    this.questionFrameDisplay = null;
    this.answerButtons = [];
    this.soundButton = null;
    this.mainContentFrame = null;
    this.isMuted = false;
    this.volume = 1;
    this.bgMusic = null;
    this.correctSound = null;
    this.failSound = null;
    this.volumeTrack = null;
    this.volumeThumb = null;
  }

  // Receive callbacks from the React shell
  init(data) {
    if (data && typeof data.onCorrect === 'function') {
      this.onCorrectAnswer = data.onCorrect;
    }
    if (data && typeof data.onGoHome === 'function') {
      this.onGoHome = data.onGoHome;
    }
  }

  // Load images and sounds used by the scene
  preload() {
    this.load.image('gameBackground', gameBackground);
    this.load.image('questionFrame', questionFrame);
    this.load.image('answerBox', answerBox);
    this.load.image('soundIcon', soundIcon);
    this.load.image('soundIconMute', soundIconMute);

    this.load.audio('bgMusic', bgMusic);
    this.load.audio('correctSound', correctSound);
    this.load.audio('failSound', failSound);

    questions.forEach((q) => {
      this.load.image(q.key, q.image);
    });

    this.load.image('popupBg', popupBg);
    this.load.image('starOn', starOn);
    this.load.image('btnHome', btnHome);
    this.load.image('btnReplay', btnReplay);
    this.load.image('btnNext', btnNext);
  }

  // Build the layout and start the first quiz question
  create() {
    this.currentQuestionIndex = 0;
    this.score = 0;
    if (this.bgMusic && this.bgMusic.isPlaying) {
        this.bgMusic.stop();
    }


    const gameWidth = this.scale.width;
    const gameHeight = this.scale.height;

    this.add.image(gameWidth / 2, gameHeight / 2, 'gameBackground')
      .setDisplaySize(gameWidth, gameHeight);

    const framePadding = gameWidth * 0.05;
    const frameWidth = gameWidth - framePadding * 2;
    const frameHeight = gameHeight - framePadding * 2;

    this.mainContentFrame = this.add.graphics();
    this.mainContentFrame.fillStyle(0xffffff, 0.7);
    this.mainContentFrame.fillRoundedRect(framePadding, framePadding, frameWidth, frameHeight, 20);

    this.scoreText = this.add.text(gameWidth - 90, 20, this.score.toString(), {
      fontSize: `${Math.round(gameHeight * 0.05)}px`,
      color: '#ffa500',
      fontFamily: 'Arial Black',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(1, 0);

    if (!this.bgMusic) {
        this.bgMusic = this.sound.add('bgMusic', { loop: true, volume: this.volume });
        this.correctSound = this.sound.add('correctSound', { volume: 1 });
        this.failSound = this.sound.add('failSound', { volume: 1 });
    }
    this.bgMusic.setVolume(this.volume);
    this.bgMusic.play();

    this.soundButton = this.add.image(
      framePadding + 50,
      framePadding + frameHeight - 50,
      this.volume <= 0.01 ? 'soundIconMute' : 'soundIcon'
    ).setScale(0.6)
    .setInteractive({ useHandCursor: true });

    if (this.volumeTrack) this.volumeTrack.destroy();
    if (this.volumeThumb) this.volumeThumb.destroy();

    const sliderHeight = gameHeight * 0.2;
    const sliderX = this.soundButton.x;
    const sliderY = this.soundButton.y - sliderHeight / 2 - 30;

    this.volumeTrack = this.add.rectangle(sliderX, sliderY, 10, sliderHeight, 0xffffff, 0.8)
      .setVisible(false);

    const thumbY = sliderY - sliderHeight / 2 + (1 - this.volume) * sliderHeight;
    this.volumeThumb = this.add.rectangle(sliderX, thumbY, 25, 20, 0xffa500)
      .setVisible(false)
      .setInteractive({ draggable: true });

    this.soundButton.on('pointerdown', () => {
      const visible = !this.volumeTrack.visible;
      this.volumeTrack.setVisible(visible);
      this.volumeThumb.setVisible(visible);
    });

    this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
      if (gameObject === this.volumeThumb) {
        const minY = this.volumeTrack.y - sliderHeight / 2;
        const maxY = this.volumeTrack.y + sliderHeight / 2;
        gameObject.y = Phaser.Math.Clamp(dragY, minY, maxY);

        this.volume = 1 - (gameObject.y - minY) / sliderHeight;
        this.bgMusic.setVolume(this.volume);

        this.soundButton.setTexture(this.volume <= 0.01 ? 'soundIconMute' : 'soundIcon');
      }
    });

    this.displayNextQuestion();
  }

  // Render the next image/question pair
  displayNextQuestion() {
    const gameWidth = this.scale.width;
    const gameHeight = this.scale.height;

    if (this.questionImageDisplay) this.questionImageDisplay.destroy();
    if (this.questionFrameDisplay) this.questionFrameDisplay.destroy();
    this.answerButtons.forEach((btn) => {
      btn.box.destroy();
      btn.text.destroy();
    });
    this.answerButtons = [];

    if (this.currentQuestionIndex >= questions.length) {
      this.showResultPopup();
      return;
    }

    const question = questions[this.currentQuestionIndex];

    const questionCenterX = gameWidth / 2;
    const questionCenterY = gameHeight * 0.3;

    this.questionFrameDisplay = this.add.image(
      questionCenterX,
      questionCenterY,
      'questionFrame'
    ).setDisplaySize(gameWidth * 0.3, gameHeight * 0.35);

    this.questionImageDisplay = this.add.image(
      questionCenterX,
      questionCenterY,
      question.key
    ).setDisplaySize(gameWidth * 0.28, gameHeight * 0.32);

    const answerSpacing = gameHeight * 0.15;
    const firstAnswerY = gameHeight * 0.6;

    question.answers.forEach((answer, index) => {
      const y = firstAnswerY + index * answerSpacing;

      const answerBoxImage = this.add.image(
        gameWidth / 2,
        y,
        'answerBox'
      ).setDisplaySize(gameWidth * 0.45, gameHeight * 0.1)
      .setInteractive({ useHandCursor: true });

      const answerText = this.add.text(gameWidth / 2, y, answer.text, {
        fontSize: `${Math.round(gameHeight * 0.05)}px`,
        color: '#000000',
        fontFamily: 'Arial',
        wordWrap: { width: gameWidth * 0.4 }
      }).setOrigin(0.5);

      this.answerButtons.push({ box: answerBoxImage, text: answerText, value: answer.value });

      answerBoxImage.on('pointerdown', () =>
        this.handleAnswer(answer.value, question.correct, { box: answerBoxImage })
      );
      answerBoxImage.on('pointerover', () => answerBoxImage.setTint(0xcccccc));
      answerBoxImage.on('pointerout', () => answerBoxImage.clearTint());
    });
  }

  // Evaluate picked answer and queue up the next question
  handleAnswer(selectedAnswer, correctAnswer, clickedButton) {
    this.answerButtons.forEach((btn) => {
      btn.box.disableInteractive();
      btn.box.clearTint();
    });

    if (selectedAnswer === correctAnswer) {
      this.score += 100;
      this.scoreText.setText(this.score.toString());
      clickedButton.box.setTint(0x00ff00);
      this.correctSound.play();
      this.onCorrectAnswer();
    } else {
      clickedButton.box.setTint(0xff0000);
      this.failSound.play();
    }

    this.time.delayedCall(1500, () => {
      this.currentQuestionIndex++;
      this.displayNextQuestion();
    });
  }

  // Final popup shown after all questions are answered
  showResultPopup() {
    const gameWidth = this.scale.width;
    const gameHeight = this.scale.height;

    const popupContainer = this.add.container(gameWidth / 2, gameHeight / 2);

    const popupBgImg = this.add.image(0, 0, 'popupBg')
      .setDisplaySize(gameWidth * 0.5, gameHeight * 0.5);
    popupContainer.add(popupBgImg);

    let totalStars = 0;
    if (this.score >= 300) totalStars = 3;
    else if (this.score >= 200) totalStars = 2;
    else if (this.score >= 100) totalStars = 1;

    const starY = -gameHeight * 0.10;
    const starSpacing = gameWidth * 0.12;

    for (let i = 0; i < 3; i++) {
      const starX = (i - 1) * starSpacing;
      const texture = i < totalStars ? 'starOn' : 'starOn';
      const star = this.add.image(starX, starY, texture).setScale(0.45);
      popupContainer.add(star);
    }

    const scoreText = this.add.text(0, 0, `${this.score}`, {
      fontSize: `${Math.round(gameHeight * 0.048)}px`,
      color: '#2db19bff',
      fontFamily: 'Arial Black'
    }).setOrigin(0.5).setY(starY + gameHeight * 0.167);
    popupContainer.add(scoreText);

    const buttonY = gameHeight * 0.18;

    const btnHomeImg = this.add.image(-gameWidth * 0.08, buttonY - 13 , 'btnHome')
      .setInteractive({ useHandCursor: true })
      .setScale(0.8);
    btnHomeImg.on('pointerdown', () => {
        if (this.bgMusic && this.bgMusic.isPlaying) {
            this.bgMusic.stop();
        }
        this.scene.stop();
        if (this.onGoHome) {
            this.onGoHome();
        }
    });
    popupContainer.add(btnHomeImg);

    const btnReplayImg = this.add.image(-6 , buttonY, 'btnReplay')
      .setInteractive({ useHandCursor: true })
      .setScale(0.8);
    btnReplayImg.on('pointerdown', () => {
        if (this.bgMusic && this.bgMusic.isPlaying) {
            this.bgMusic.stop();
        }
        this.scene.restart();
    });
    popupContainer.add(btnReplayImg);

    const btnNextImg = this.add.image(gameWidth * 0.076 , buttonY - 12, 'btnNext')
      .setInteractive({ useHandCursor: true })
      .setScale(0.8);
    btnNextImg.on('pointerdown', () => console.log('Go to next level...'));
    popupContainer.add(btnNextImg);
  }
}
