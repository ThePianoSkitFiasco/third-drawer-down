const INTERPRETATION_EFFECTS = {
  "I was there": { presence: 2, tenderness: 1 },
  "I missed this": { guilt: 2, dissociation: 1 },
  "I did my best": { presence: 1, guilt: -1, tenderness: 1 },
  "I don't remember": { dissociation: 2, guilt: 1 },
};

const HANDLING_EFFECTS = {
  Keep: { clinging: 2, tenderness: 1 },
  Photograph: { dissociation: 1, presence: 1 },
  Return: { tenderness: 1, guilt: 1 },
  Discard: { clinging: -1, guilt: 1 },
};

export default class MemoryState {
  constructor() {
    this.stats = {
      presence: 0,
      guilt: 0,
      tenderness: 0,
      dissociation: 0,
      clinging: 0,
    };
    this.selectedObjectId = null;
    this.selectedInterpretation = null;
    this.handledObjects = [];
    this.objectChoices = {};
  }

  selectObject(objectId) {
    this.selectedObjectId = objectId;
  }

  applyInterpretation(choice) {
    this.selectedInterpretation = choice;
    this.applyEffects(INTERPRETATION_EFFECTS[choice]);
  }

  applyHandling(action) {
    this.applyEffects(HANDLING_EFFECTS[action]);
  }

  markHandled(objectId, action) {
    if (!this.handledObjects.includes(objectId)) {
      this.handledObjects.push(objectId);
    }

    if (!this.objectChoices[objectId]) {
      this.objectChoices[objectId] = {};
    }

    this.objectChoices[objectId].action = action;
    this.objectChoices[objectId].interpretation = this.selectedInterpretation;
  }

  isHandled(objectId) {
    return this.handledObjects.includes(objectId);
  }

  allHandled(total) {
    return this.handledObjects.length >= total;
  }

  getDominantStat() {
    let dominantKey = "presence";
    let dominantValue = this.stats[dominantKey];

    for (const [key, value] of Object.entries(this.stats)) {
      if (value > dominantValue) {
        dominantKey = key;
        dominantValue = value;
      }
    }

    return dominantKey;
  }

  getMemoryTone() {
    const { guilt, tenderness, dissociation } = this.stats;
    const dominantStat = this.getDominantStat();

    if (dominantStat === "guilt" && guilt >= 2) {
      return "guilt";
    }

    if (dominantStat === "tenderness" && tenderness >= 2) {
      return "tender";
    }

    if (dominantStat === "dissociation" && dissociation >= 2) {
      return "dissociated";
    }

    return "neutral";
  }

  getDebugText() {
    return [
      `selectedObjectId: ${this.selectedObjectId ?? "none"}`,
      `selectedInterpretation: ${this.selectedInterpretation ?? "none"}`,
      `presence: ${this.stats.presence}`,
      `guilt: ${this.stats.guilt}`,
      `tenderness: ${this.stats.tenderness}`,
      `dissociation: ${this.stats.dissociation}`,
      `clinging: ${this.stats.clinging}`,
      `handledObjects: ${this.handledObjects.join(", ") || "none"}`,
    ].join("\n");
  }

  applyEffects(effects = {}) {
    for (const [key, value] of Object.entries(effects)) {
      const nextValue = (this.stats[key] || 0) + value;
      this.stats[key] = Math.max(0, nextValue);
    }
  }
}
