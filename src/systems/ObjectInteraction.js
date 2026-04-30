export function findObjectById(objects, objectId) {
  return objects.find((object) => object.id === objectId);
}

export function getObjectDisplayName(object, isHandled) {
  const prefix = isHandled ? "✓ " : "• ";
  return `${prefix}${object.name}`;
}

export function getMemoryText(object, tone) {
  if (!object || !object.memoryFragments) {
    return "";
  }

  return object.memoryFragments[tone] || object.memoryFragments.neutral || "";
}

export function formatArtifactDetails(object) {
  if (!object || !Array.isArray(object.artifactDetails)) {
    return "";
  }

  return object.artifactDetails.map((detail) => `- ${detail}`).join("\n");
}

export function formatObjectMeta(object) {
  if (!object) {
    return "";
  }

  return [
    `Name: ${object.name}`,
    `Year: ${object.year}`,
    `Condition: ${object.condition}`,
    `Found: ${object.found}`,
  ].join("\n");
}
