function getReadingBody(stat) {
  const bodies = {
    clinging: [
      "Nothing left the drawer easily.",
      "Each object was asked to keep holding its place.",
      "Weight became its own kind of reassurance.",
    ],
    guilt: [
      "The room around these objects stayed just out of reach.",
      "What returned most clearly was absence.",
      "The drawer closed on what could not be corrected.",
    ],
    tenderness: [
      "The smallest things carried the most warmth.",
      "Wear and care sat beside each other without argument.",
      "The drawer offered proof without asking for certainty.",
    ],
    dissociation: [
      "The objects stayed legible at a distance.",
      "Edges, labels, surfaces: all easier than the feeling itself.",
      "What was yours appeared as if behind a pane of glass.",
    ],
    presence: [
      "Memory did not arrive whole, but it arrived.",
      "Details held long enough to be looked at directly.",
      "The drawer opened into something lived, not only stored.",
    ],
    default: [
      "The drawer closed again.",
      "The objects remained where they were found.",
    ],
  };

  return (bodies[stat] || bodies.default).join("\n");
}

export function getDominantEmotionalReading(memoryState) {
  const dominantStat = memoryState.getDominantStat();
  const titles = {
    clinging: "The Drawer Stayed Heavy",
    guilt: "What Was Missed",
    tenderness: "Small Proofs",
    dissociation: "A Life Seen Through Glass",
    presence: "You Were There",
    default: "The Drawer",
  };

  return {
    title: titles[dominantStat] || titles.default,
    body: getReadingBody(dominantStat),
  };
}

export function getChapterSummary(memoryState, objects) {
  const counts = {
    Keep: 0,
    Photograph: 0,
    Return: 0,
    Discard: 0,
  };

  const handledLines = [];

  for (const object of objects) {
    const choice = memoryState.objectChoices[object.id];

    if (!choice || !choice.action) {
      continue;
    }

    if (counts[choice.action] !== undefined) {
      counts[choice.action] += 1;
    }

    handledLines.push(
      `${object.name} — ${choice.action} / ${choice.interpretation || ""}`
    );
  }

  return {
    counts,
    emotionalReading: getDominantEmotionalReading(memoryState),
    handledLines,
  };
}
