// The copy patterns that make writing read as machine-made. Shared by voice-lint.mjs and ai-tells.mjs.
// Sources: the human-voice editor briefs U Scale wrote for client and in-house copy (Nov 2026).
// Each entry: [id, regex, what to do instead]. IDs match skills/human-made/references/tells-catalogue.md.

export const WORDS = [
  /\bstunning\b/gi, /\bseamless(ly)?\b/gi, /\belevat(e|es|ed|ing)\b/gi, /\bunlock(s|ed|ing)?\b/gi, /\bharness(es|ed|ing)?\b/gi,
  /\bleverag(e|es|ed|ing)\b/gi, /\bfoster(s|ed|ing)?\b/gi, /\bdelv(e|es|ed|ing)\b/gi, /\btapestry\b/gi, /\brealm\b/gi,
  /\bgame-?changer/gi, /\bcutting-edge\b/gi, /\bstate-of-the-art\b/gi, /\bworld-class\b/gi, /\bcaptivating\b/gi,
  /\bvibrant\b/gi, /\btruly\b/gi, /\bpivotal\b/gi, /\brobust\b/gi, /\bholistic(ally)?\b/gi, /\bsynerg(y|ies|istic)\b/gi,
  /\bempower(s|ed|ing|ment)?\b/gi, /\bthriv(e|es|ing)\b/gi, /\btestament\b/gi, /\bat the heart of\b/gi,
  /\b(stand|stood) the test of time\b/gi, /\bfuture-(ready|proof)\b/gi, /\bever-(evolving|changing)\b/gi,
  /\binnovative\b/gi, /\bcrucial\b/gi, /\bboasts?\b/gi, /\bnestled\b/gi, /\bit[’']s worth (noting|mentioning)\b/gi,
  /\bin conclusion\b/gi, /\bultimately\b/gi, /\bpeace of mind\b/gi, /\bhassle-free\b/gi, /\bone-stop\b/gi,
  /\btake[s]? .{0,14}to the next level\b/gi, /\bdigital (presence|landscape|journey)\b/gi, /\bonline presence\b/gi,
  /\bsecond to none\b/gi, /\bmeticulous(ly)?\b/gi, /\bunparalleled\b/gi, /\bembark\b/gi, /\bnavigat(e|ing) the\b/gi,
  /\bresonate(s)?\b/gi, /\belevated\b/gi, /\bcraft(ed|ing)? (an? )?(experience|journey)s?\b/gi, /\bimmersive\b/gi,
  /\bbespoke\b/gi, /\bcurated\b/gi, /\btailored\b/gi, /\btransformative\b/gi, /\bsupercharge\b/gi, /\bstreamline[sd]?\b/gi,
];

export const OPENERS = [
  /\bin today[’']s\b/gi, /\bin the (ever|fast)-[a-z]+\b/gi, /\bwhether you[’']re\b/gi, /\bwhen it comes to\b/gi,
  /\bit[’']s no secret\b/gi, /\blet[’']s dive\b/gi, /\bimagine (a|an|if|your)\b/gi, /\blook no further\b/gi,
  /\bready to (take|transform|elevate|grow)\b/gi, /\bin a world where\b/gi, /\bwelcome to\b/gi,
];

export const CONTRAST = [
  /\bnot (just|only|merely|simply) (a |an |the )?\w+[^.]{0,60}\b(but|it[’']s|it is)\b/gi,
  /\b(don[’']t|doesn[’']t|isn[’']t|aren[’']t) (just|only|simply|merely)\b/gi,
  /\bmore than (just )?(a|an)\b/gi, /\bgo(es)? beyond\b/gi, /\bisn[’']t (just|simply|only)\b/gi,
  /\bit[’']s not about\b[^.]{0,60}\bit[’']s about\b/gi,
];

const count = (text, list) => {
  const hits = {};
  for (const re of list) for (const m of text.matchAll(re)) { const k = m[0].toLowerCase(); hits[k] = (hits[k] || 0) + 1; }
  return hits;
};
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);

// Full copy profile of a block of visible text.
export function copyProfile(text) {
  const words = (text.match(/\S+/g) || []).length;
  const w = count(text, WORDS), o = count(text, OPENERS), c = count(text, CONTRAST);
  const emDashes = (text.match(/—/g) || []).length;
  const exclaims = (text.match(/!(?=\s|$)/g) || []).length;
  const xNotY = (text.match(/,\s+not\s+(a|an|the|to|just|only)?\s*\w+/gi) || []).length;
  const sentences = text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.split(/\s+/).length > 3);
  const lens = sentences.map(s => s.split(/\s+/).length);
  const mean = lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length);
  const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(1, lens.length));
  const rhetorical = (text.match(/\?\s+(The answer|Simple|Here[’']s|It[’']s|Yes|No)\b/g) || []).length;
  const triads = (text.match(/\b\w+(ion|ity|ness|ment)\b, \b\w+(ion|ity|ness|ment)\b,? and \b\w+(ion|ity|ness|ment)\b/gi) || []).length;
  const tells = sum(w) + sum(o) + sum(c) + emDashes + xNotY + rhetorical + triads;
  return {
    words, tells, per1000: +(tells / Math.max(1, words) * 1000).toFixed(1),
    machineWords: w, openers: o, contrasts: c, emDashes, exclaims, xNotY, rhetorical, triads,
    sentences: lens.length, meanLen: +mean.toFixed(1), sdLen: +sd.toFixed(1),
  };
}

// Placeholder people and brands that templates and generators reach for.
export const PLACEHOLDER = /\b(lorem ipsum|dolor sit amet|john doe|jane doe|sarah (johnson|chen|williams|miller)|michael (chen|brown|smith)|emily (chen|davis|rodriguez)|alex (johnson|morgan|rivera)|david (kim|chen|park)|jessica (lee|wong)|acme( corp| inc)?|example\.com|techcorp|startupco|\[your [a-z ]+\]|\{\{\s*\w+\s*\}\})/gi;
// Big round numbers with no source next to them.
export const STAT_CLAIM = /\b(\d{1,3}(,\d{3})+|\d+(\.\d+)?[kKmM])\+?\s+(happy |satisfied )?(customers|clients|users|businesses|teams|downloads|projects)\b|\b99(\.9+)?%|\b\d+x (faster|more|growth|roi)\b|\b24\/7\b/gi;
