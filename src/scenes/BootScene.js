export default class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  preload() {
    const { width, height } = this.scale;

    this.add.text(width / 2, height / 2, "Opening the drawer...", {
      fontFamily: "sans-serif",
      fontSize: "24px",
      color: "#f1e9df",
    }).setOrigin(0.5);

    this.load.json("chapter1Objects", "assets/data/chapter1_objects.json");
  }

  create() {
    this.scene.start("Chapter1Scene");
  }
}
