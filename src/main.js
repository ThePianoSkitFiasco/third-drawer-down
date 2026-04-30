import BootScene from "./scenes/BootScene.js";
import Chapter1Scene from "./scenes/Chapter1Scene.js";
import SummaryScene from "./scenes/SummaryScene.js";

const config = {
  type: Phaser.AUTO,
  width: 1024,
  height: 768,
  backgroundColor: "#1f1b18",
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, Chapter1Scene, SummaryScene],
};

new Phaser.Game(config);
