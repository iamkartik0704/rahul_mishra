// Strip inline resource markers ("[pdf]", "(Link)", "(pdf)") from display text,
// since those are surfaced separately as link buttons.
export function displayText(text) {
  return text
    .replace(/\s*[[(]\s*(pdf|link|paper|doi)\s*[\])]\s*/gi, " ")
    .replace(/\s+([.,])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

// Pull a publication/paper title out of a citation when it is quoted.
export function extractTitle(text) {
  const m = text.match(/[“"]([^”"]{6,})[”"]/);
  return m ? m[1].trim() : null;
}
