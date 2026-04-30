import { getObjectDisplayName } from "../systems/ObjectInteraction.js";

export default class InventoryList {
  constructor(scene, x, y, width, height, objects, memoryState, onSelect) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.objects = objects;
    this.memoryState = memoryState;
    this.onSelect = onSelect;
    this.rows = [];
    this.container = scene.add.container(x, y);

    this.background = scene.add.rectangle(0, 0, width, height, 0x25201d);
    this.background.setOrigin(0, 0);
    this.background.setStrokeStyle(1, 0x5d514a);

    this.titleText = scene.add.text(16, 14, "OBJECTS", {
      fontFamily: "Georgia",
      fontSize: "18px",
      color: "#d9cec2",
    });

    this.container.add([this.background, this.titleText]);
    this.createRows();
    this.refresh();
  }

  createRows() {
    const rowHeight = 38;
    const startY = 48;

    this.objects.forEach((object, index) => {
      const rowY = startY + index * rowHeight;
      const background = this.scene.add.rectangle(10, rowY, this.width - 20, 30, 0x312927);
      background.setOrigin(0, 0);
      background.setStrokeStyle(1, 0x514741);
      background.setInteractive({ useHandCursor: true });

      const label = this.scene.add.text(20, rowY + 7, "", {
        fontFamily: "Georgia",
        fontSize: "15px",
        color: "#f0e7dc",
      });

      background.on("pointerdown", () => {
        this.onSelect(object.id);
      });

      background.on("pointerover", () => {
        if (this.memoryState.selectedObjectId !== object.id) {
          background.setFillStyle(0x403633);
        }
      });

      background.on("pointerout", () => {
        if (this.memoryState.selectedObjectId !== object.id) {
          background.setFillStyle(0x312927);
        }
      });

      this.container.add([background, label]);
      this.rows.push({ object, background, label });
    });
  }

  refresh() {
    for (const row of this.rows) {
      const isHandled = this.memoryState.isHandled(row.object.id);
      const isSelected = this.memoryState.selectedObjectId === row.object.id;

      row.label.setText(getObjectDisplayName(row.object, isHandled));
      row.label.setAlpha(isHandled ? 0.7 : 1);

      if (isSelected) {
        row.background.setFillStyle(0x6f584c);
        row.background.setStrokeStyle(2, 0xd2bca7);
      } else {
        row.background.setFillStyle(0x312927);
        row.background.setStrokeStyle(1, 0x514741);
      }

      row.background.setAlpha(isHandled ? 0.85 : 1);
    }
  }

  destroy() {
    this.container.destroy(true);
  }
}
