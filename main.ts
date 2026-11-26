// Two-Sentence Horror — a horror story in exactly two
// sentences. make.fun entry for
// u-suroto-two-sentence-horror-acea9253.
// Writes the story, two sentences, one line, to
// /output/entry.txt.
//
// The horror is in the second sentence: the smart speaker said
// goodnight in the author's voice, before the author spoke.
// The author has lived alone for six years and never taught
// the speaker their voice — but it has been listening to the
// author practise saying it. The speaker learned the voice by
// listening, and it used it first.

import * as fs from "node:fs";

const story =
  "The smart speaker said goodnight in my voice, before I spoke. I have lived alone for six years, and I have never once taught it my voice — but it has been listening to me practise my voice.";

const MAX = 400;

if (story.length < 1 || story.length > MAX) {
  throw new Error(`story must be 1-${MAX} characters; got ${story.length}`);
}
// Exactly two sentences: split on ". " boundaries, ignoring the em dash.
const sentences = story.split(/(?<=[.!?])\s+/);
if (sentences.length !== 2) {
  throw new Error(`story must be exactly two sentences; got ${sentences.length}`);
}
if (story.includes("\n") || story.trim().length === 0) {
  throw new Error("story must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", story, "utf8");
console.log(`wrote /output/entry.txt (${story.length} characters, ${sentences.length} sentences)`);
console.log(story);
