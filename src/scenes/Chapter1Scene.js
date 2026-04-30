import MemoryState from "../systems/MemoryState.js";
import InventoryList from "../ui/InventoryList.js";
import InspectionPanel from "../ui/InspectionPanel.js";
import ChoiceButtons from "../ui/ChoiceButtons.js";
import { findObjectById } from "../systems/ObjectInteraction.js";

export default class Chapter1Scene extends Phaser.Scene {
  constructor() {
    super("Chapter1Scene");
  }

  create() {
    this.objects = this.cache.json.get("chapter1Objects").objects;
    this.memoryState = new MemoryState();
    this.drawerObjects = {};

    this.cameras.main.setBackgroundColor("#191614");

    this.createLayout();
    this.createDrawerObjects();
    this.updateDebug();
  }

  createLayout() {
    this.add.text(32, 24, "Chapter 1: The Drawer", {
      fontFamily: "Georgia",
      fontSize: "30px",
      color: "#ece0d3",
    });

    this.inventoryList = new InventoryList(
      this,
      32,
      74,
      180,
      446,
      this.objects,
      this.memoryState,
      (objectId) => this.selectObject(objectId)
    );

    this.drawerArea = this.add.rectangle(234, 40, 420, 480, 0x2d2a28);
    this.drawerArea.setOrigin(0, 0);
    this.drawerArea.setStrokeStyle(2, 0x645b54);

    this.add.text(250, 52, "third drawer down", {
      fontFamily: "Georgia",
      fontSize: "16px",
      color: "#bcae9f",
    });

    this.inspectionPanel = new InspectionPanel(this, 678, 74, 314, 446);

    this.interpButtons = new ChoiceButtons(
      this,
      234,
      548,
      "Interpretation",
      [
        "I was there",
        "I missed this",
        "I did my best",
        "I don't remember",
      ],
      (choice) => this.chooseInterpretation(choice)
    );

    this.handlingButtons = new ChoiceButtons(
      this,
      484,
      548,
      "Handling",
      ["Keep", "Photograph", "Return", "Discard"],
      (action) => this.chooseHandling(action)
    );

    this.interpButtons.setEnabled(false);
    this.handlingButtons.setEnabled(false);

    this.debugText = this.add.text(32, 538, "", {
      fontFamily: "Georgia",
      fontSize: "13px",
      color: "#8f8277",
      wordWrap: { width: 180 },
      lineSpacing: 4,
    });
  }

  createDrawerObjects() {
    const drawerX = 234;
    const drawerY = 40;

    for (const object of this.objects) {
      const localX = object.drawerPosition.x;
      const localY = object.drawerPosition.y;
      const worldX = drawerX + localX;
      const worldY = drawerY + localY;
      const color = Number(object.placeholderColor);

      const placeholder = this.add.rectangle(worldX, worldY, 76, 50, color);
      placeholder.setOrigin(0.5);
      placeholder.setStrokeStyle(1, 0x5e564f);
      placeholder.setInteractive({ useHandCursor: true });

      const label = this.add.text(worldX, worldY + 38, object.name, {
        fontFamily: "Georgia",
        fontSize: "13px",
        color: "#d7ccc1",
        align: "center",
        wordWrap: { width: 100 },
      }).setOrigin(0.5, 0);

      placeholder.on("pointerover", () => {
        if (!this.memoryState.isHandled(object.id) && this.memoryState.selectedObjectId !== object.id) {
          placeholder.setStrokeStyle(2, 0xcbb59f);
        }
      });

      placeholder.on("pointerout", () => {
        if (this.memoryState.selectedObjectId !== object.id) {
          placeholder.setStrokeStyle(1, 0x5e564f);
        }
      });

      placeholder.on("pointerdown", () => {
        if (this.memoryState.isHandled(object.id)) {
          return;
        }

        this.selectObject(object.id);
      });

      this.drawerObjects[object.id] = {
        placeholder,
        label,
      };
    }

    this.refreshDrawerObjects();
  }

  selectObject(objectId) {
    const object = findObjectById(this.objects, objectId);

    if (!object) {
      return;
    }

    this.memoryState.selectObject(objectId);
    this.inspectionPanel.showObject(object, this.memoryState.getMemoryTone());
    this.inventoryList.refresh();
    this.refreshDrawerObjects();
    this.interpButtons.clearSelected();
    this.handlingButtons.clearSelected();
    this.handlingButtons.setEnabled(false);

    if (this.memoryState.isHandled(objectId)) {
      this.interpButtons.setEnabled(false);
    } else {
      this.interpButtons.setEnabled(true);
    }

    this.updateDebug();
  }

  chooseInterpretation(choice) {
    const objectId = this.memoryState.selectedObjectId;

    if (!objectId) {
      return;
    }

    const object = findObjectById(this.objects, objectId);

    this.memoryState.applyInterpretation(choice);
    this.interpButtons.setSelected(choice);
    this.inspectionPanel.showObject(object, this.memoryState.getMemoryTone());
    this.handlingButtons.setEnabled(true);
    this.updateDebug();
  }

  chooseHandling(action) {
    const objectId = this.memoryState.selectedObjectId;

    if (!objectId) {
      return;
    }

    this.memoryState.applyHandling(action);
    this.handlingButtons.setSelected(action);
    this.memoryState.markHandled(objectId, action);
    this.refreshDrawerObjects();
    this.inventoryList.refresh();
    this.interpButtons.setEnabled(false);
    this.handlingButtons.setEnabled(false);
    this.updateDebug();

    if (this.memoryState.allHandled(this.objects.length)) {
      this.time.delayedCall(800, () => {
        this.scene.start("SummaryScene", {
          memoryState: this.memoryState,
          objects: this.objects,
        });
      });
    }
  }

  refreshDrawerObjects() {
    for (const object of this.objects) {
      const entry = this.drawerObjects[object.id];
      const isHandled = this.memoryState.isHandled(object.id);
      const isSelected = this.memoryState.selectedObjectId === object.id;

      entry.placeholder.setAlpha(isHandled ? 0.35 : 1);
      entry.label.setAlpha(isHandled ? 0.55 : 0.95);

      if (isHandled) {
        entry.placeholder.disableInteractive();
        entry.placeholder.setStrokeStyle(1, 0x4a433e);
      } else {
        entry.placeholder.setInteractive({ useHandCursor: true });

        if (isSelected) {
          entry.placeholder.setStrokeStyle(3, 0xe1c9b1);
        } else {
          entry.placeholder.setStrokeStyle(1, 0x5e564f);
        }
      }
    }
  }

  updateDebug() {
    const lines = this.memoryState.getDebugText().split("\n");
    const compressed = lines.map((line) => line.replace(": ", "=")).join(" | ");
    this.debugText.setText(compressed);
  }
}
