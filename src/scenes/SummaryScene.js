import { getChapterSummary } from "../systems/EndingLogic.js";

export default class SummaryScene extends Phaser.Scene {
  constructor() {
    super("SummaryScene");
  }

  init(data) {
    this.memoryState = data.memoryState;
    this.objects = data.objects || [];
  }

  create() {
    const { width, height } = this.scale;
    const summary = getChapterSummary(this.memoryState, this.objects);
    const counts = summary.counts;
    const handledLinesText = summary.handledLines.length > 0
      ? summary.handledLines.map((line) => `- ${line}`).join("\n")
      : "- Nothing handled.";

    this.cameras.main.setBackgroundColor("#1f1b18");

    this.add.text(72, 48, "Chapter 1 Complete: The Drawer", {
      fontFamily: "Georgia",
      fontSize: "32px",
      color: "#efe4d8",
    });

    this.add.text(72, 106, summary.emotionalReading.title, {
      fontFamily: "Georgia",
      fontSize: "24px",
      color: "#d7c2ad",
    });

    this.add.text(72, 146, summary.emotionalReading.body, {
      fontFamily: "Georgia",
      fontSize: "18px",
      color: "#d8cec4",
      lineSpacing: 8,
      wordWrap: { width: width - 144 },
    });

    this.add.text(72, 256, [
      `Kept: ${counts.Keep}`,
      `Photographed: ${counts.Photograph}`,
      `Returned: ${counts.Return}`,
      `Discarded: ${counts.Discard}`,
    ], {
      fontFamily: "Georgia",
      fontSize: "18px",
      color: "#e7dbcf",
      lineSpacing: 8,
    });

    this.add.text(72, 372, handledLinesText, {
      fontFamily: "Georgia",
      fontSize: "16px",
      color: "#cdbfb3",
      lineSpacing: 6,
      wordWrap: { width: 420 },
    });

    this.add.text(560, 256, this.memoryState.getDebugText(), {
      fontFamily: "Georgia",
      fontSize: "16px",
      color: "#bfaea2",
      lineSpacing: 6,
      wordWrap: { width: width - 632 },
    });

    this.add.text(width / 2, height - 42, "The drawer is not empty. It is only sorted.", {
      fontFamily: "Georgia",
      fontSize: "17px",
      color: "#d4c6ba",
    }).setOrigin(0.5);
  }
}
