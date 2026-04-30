import {
  formatArtifactDetails,
  formatObjectMeta,
  getMemoryText,
} from "../systems/ObjectInteraction.js";

export default class InspectionPanel {
  constructor(scene, x, y, width, height) {
    this.scene = scene;
    this.width = width;
    this.height = height;
    this.container = scene.add.container(x, y);

    this.background = scene.add.rectangle(0, 0, width, height, 0x2a2421);
    this.background.setOrigin(0, 0);
    this.background.setStrokeStyle(1, 0x5f524b);

    this.contentText = scene.add.text(20, 20, "", {
      fontFamily: "Georgia",
      fontSize: "17px",
      color: "#e6ddd4",
      wordWrap: { width: width - 40 },
      lineSpacing: 6,
    });

    this.container.add([this.background, this.contentText]);
    this.clear();
  }

  clear() {
    this.contentText.setText("Select an object.");
  }

  showObject(object, memoryTone) {
    const metaText = formatObjectMeta(object);
    const artifactText = formatArtifactDetails(object);
    const memoryText = getMemoryText(object, memoryTone);

    this.contentText.setText([
      object.name,
      "",
      metaText,
      "",
      "ARTIFACT",
      artifactText,
      "",
      "MEMORY",
      memoryText,
      "",
      "QUESTION",
      object.question,
    ]);
  }

  destroy() {
    this.container.destroy(true);
  }
}
