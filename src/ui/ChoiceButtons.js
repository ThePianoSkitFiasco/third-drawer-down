export default class ChoiceButtons {
  constructor(scene, x, y, title, choices, onChoose) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.title = title;
    this.choices = choices;
    this.onChoose = onChoose;
    this.buttons = [];
    this.enabled = true;
    this.selectedChoice = null;
    this.container = scene.add.container(x, y);

    this.titleText = scene.add.text(0, 0, title, {
      fontFamily: "Georgia",
      fontSize: "18px",
      color: "#e0d5ca",
    });
    this.container.add(this.titleText);

    this.createButtons();
    this.refreshStyles();
  }

  createButtons() {
    const buttonWidth = 220;
    const buttonHeight = 34;
    const startY = 34;

    this.choices.forEach((choice, index) => {
      const offsetY = startY + index * 44;
      const background = this.scene.add.rectangle(0, offsetY, buttonWidth, buttonHeight, 0x3a302c);
      background.setOrigin(0, 0);
      background.setStrokeStyle(1, 0x6d5f58);

      const label = this.scene.add.text(12, offsetY + 8, choice, {
        fontFamily: "Georgia",
        fontSize: "16px",
        color: "#f1e9df",
      });

      background.setInteractive({ useHandCursor: true });
      background.on("pointerover", () => {
        if (this.enabled && this.selectedChoice !== choice) {
          background.setFillStyle(0x4b3f3a);
        }
      });
      background.on("pointerout", () => {
        if (this.enabled && this.selectedChoice !== choice) {
          background.setFillStyle(0x3a302c);
        }
      });
      background.on("pointerdown", () => {
        if (!this.enabled) {
          return;
        }

        this.setSelected(choice);
        this.onChoose(choice);
      });

      this.container.add(background);
      this.container.add(label);
      this.buttons.push({ choice, background, label });
    });
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    this.refreshStyles();
  }

  setSelected(choice) {
    this.selectedChoice = choice;
    this.refreshStyles();
  }

  clearSelected() {
    this.selectedChoice = null;
    this.refreshStyles();
  }

  refreshStyles() {
    for (const button of this.buttons) {
      const isSelected = button.choice === this.selectedChoice;

      if (!this.enabled) {
        button.background.disableInteractive();
        button.background.setFillStyle(0x2a2421);
        button.background.setStrokeStyle(1, 0x4b413d);
        button.label.setAlpha(0.45);
        continue;
      }

      button.background.setInteractive({ useHandCursor: true });
      button.label.setAlpha(1);

      if (isSelected) {
        button.background.setFillStyle(0x8a6a58);
        button.background.setStrokeStyle(2, 0xd5c0ab);
      } else {
        button.background.setFillStyle(0x3a302c);
        button.background.setStrokeStyle(1, 0x6d5f58);
      }
    }
  }

  destroy() {
    this.container.destroy(true);
  }
}
