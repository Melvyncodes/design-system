export const stages = {
  review: { label: "Awaiting proof", detail: "Check the proof and confirm the trim size before printing." },
  hold: { label: "Files on hold", detail: "Replace the missing image and submit a fresh proof." },
  ready: { label: "Ready for press", detail: "The proof is approved. Release the job to the print queue." }
};

// Only the fixed catalog can supply text or attributes in exported HTML.
export function specimen(stage, format) {
  if (!Object.hasOwn(stages, stage)) throw new RangeError("Unknown print stage");
  const { label, detail } = stages[stage];
  if (format === "tag") {
    return `<span class="ps-signal ps-tag" data-stage="${stage}">${label}</span>`;
  }
  if (format === "notice") {
    return `<div class="ps-signal ps-notice" data-stage="${stage}">\n  <strong>${label}</strong>\n  <p>${detail}</p>\n</div>`;
  }
  throw new RangeError("Unknown format");
}
