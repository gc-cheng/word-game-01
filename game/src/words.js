// Rhyme & Reason — the word list.
//
// Every word lives in exactly one rhyme family. A family is a set of words
// that share one ending sound (their spelling may differ: ATE holds "date"
// and "bait" and "eight", because all three end in the same /eɪt/ sound).
// Words with two pronunciations ("tear", "close", "wind", "wound") were left
// out on purpose, so a rhyme is never a judgement call.
//
// Each family is an object: { rime, words }. `rime` is only a label — the
// game never shows it. The list was written by hand for this game.

export const FAMILIES = [
  { rime: 'ITE', words: ['bite', 'cite', 'kite', 'mite', 'rite', 'site', 'white', 'write', 'quite', 'sprite', 'bright', 'light', 'night', 'right', 'sight', 'flight', 'tight', 'might', 'fright', 'blight'] },
  { rime: 'EAM', words: ['beam', 'cream', 'dream', 'gleam', 'seam', 'steam', 'team', 'scream', 'seem', 'theme'] },
  { rime: 'ORE', words: ['bore', 'core', 'fore', 'more', 'pore', 'shore', 'sore', 'store', 'wore', 'chore', 'oar', 'boar', 'roar', 'soar'] },
  { rime: 'AIN', words: ['brain', 'chain', 'gain', 'main', 'pain', 'rain', 'strain', 'train', 'vain', 'plain', 'bane', 'cane', 'lane', 'mane', 'pane', 'vane', 'crane', 'plane'] },
  { rime: 'OOK', words: ['book', 'cook', 'hook', 'look', 'took', 'shook', 'brook', 'crook'] },
  { rime: 'EST', words: ['best', 'chest', 'guest', 'jest', 'nest', 'pest', 'rest', 'test', 'vest', 'west'] },
  { rime: 'ING', words: ['king', 'ring', 'sing', 'wing', 'bring', 'sting', 'swing', 'spring', 'thing', 'string'] },
  { rime: 'ALL', words: ['ball', 'call', 'fall', 'hall', 'mall', 'tall', 'wall', 'small', 'stall'] },
  { rime: 'EEP', words: ['beep', 'deep', 'keep', 'peep', 'seep', 'sheep', 'sleep', 'sweep', 'weep', 'cheap', 'heap', 'leap', 'reap'] },
  { rime: 'OWN', words: ['brown', 'clown', 'crown', 'down', 'frown', 'gown', 'town', 'drown'] },
  { rime: 'AY', words: ['day', 'bay', 'hay', 'jay', 'lay', 'may', 'pay', 'ray', 'say', 'way', 'play', 'stay', 'gray', 'they', 'prey'] },
  { rime: 'EAR', words: ['dear', 'fear', 'gear', 'hear', 'near', 'rear', 'year', 'clear', 'beer', 'deer', 'peer', 'seer', 'steer', 'cheer', 'sheer'] },
  { rime: 'UMP', words: ['bump', 'dump', 'hump', 'jump', 'lump', 'pump', 'stump', 'plump'] },
  { rime: 'ASH', words: ['bash', 'cash', 'dash', 'flash', 'gash', 'hash', 'lash', 'mash', 'rash', 'sash'] },
  { rime: 'ILL', words: ['bill', 'dill', 'fill', 'gill', 'hill', 'kill', 'mill', 'pill', 'sill', 'still', 'will'] },
  { rime: 'OG', words: ['bog', 'cog', 'dog', 'fog', 'hog', 'jog', 'log', 'frog'] },
  { rime: 'AND', words: ['band', 'hand', 'land', 'sand', 'stand', 'grand', 'brand'] },
  { rime: 'ELL', words: ['bell', 'cell', 'dell', 'fell', 'hell', 'jell', 'sell', 'tell', 'well', 'yell', 'shell', 'smell'] },
  { rime: 'AP', words: ['cap', 'gap', 'lap', 'map', 'nap', 'rap', 'sap', 'tap', 'clap', 'flap', 'snap', 'trap'] },
  { rime: 'IN', words: ['bin', 'din', 'fin', 'gin', 'kin', 'pin', 'sin', 'tin', 'win', 'chin', 'grin', 'spin', 'thin', 'inn'] },
  { rime: 'OP', words: ['cop', 'hop', 'mop', 'pop', 'top', 'chop', 'drop', 'flop', 'shop', 'stop'] },
  { rime: 'UG', words: ['bug', 'dug', 'hug', 'jug', 'lug', 'mug', 'pug', 'rug', 'tug', 'snug', 'plug'] },
  { rime: 'ED', words: ['bed', 'dead', 'fed', 'head', 'led', 'red', 'wed', 'bread', 'dread', 'shed', 'sled'] },
  { rime: 'ACK', words: ['back', 'hack', 'lack', 'pack', 'rack', 'sack', 'tack', 'black', 'crack', 'snack', 'track'] },
  { rime: 'UNK', words: ['bunk', 'dunk', 'hunk', 'junk', 'punk', 'sunk', 'trunk', 'chunk', 'skunk'] },
  { rime: 'ISH', words: ['dish', 'fish', 'wish', 'swish'] },
  { rime: 'OON', words: ['soon', 'moon', 'noon', 'spoon', 'croon'] },
  { rime: 'ET', words: ['bet', 'get', 'jet', 'let', 'met', 'net', 'pet', 'set', 'vet', 'wet', 'fret'] },
  { rime: 'AR', words: ['bar', 'car', 'far', 'jar', 'mar', 'par', 'tar', 'star', 'scar', 'spar'] },
  { rime: 'OY', words: ['boy', 'joy', 'toy', 'coy', 'soy', 'ploy'] },
  { rime: 'AW', words: ['claw', 'jaw', 'law', 'paw', 'raw', 'saw', 'flaw', 'draw', 'straw'] },
  { rime: 'EW', words: ['blew', 'chew', 'dew', 'few', 'grew', 'knew', 'new', 'pew', 'stew', 'view', 'too', 'zoo', 'boo', 'coo', 'moo', 'blue', 'clue', 'glue', 'true', 'shoe', 'two'] },
  { rime: 'ICE', words: ['dice', 'ice', 'lice', 'mice', 'nice', 'price', 'rice', 'slice', 'spice', 'twice'] },
  { rime: 'OKE', words: ['joke', 'poke', 'woke', 'broke', 'smoke', 'spoke', 'choke', 'oak', 'soak', 'cloak', 'croak'] },
  { rime: 'ATE', words: ['date', 'fate', 'gate', 'hate', 'late', 'mate', 'rate', 'state', 'plate', 'bait', 'wait', 'eight', 'weight', 'great'] },
  { rime: 'OSE', words: ['hose', 'nose', 'pose', 'rose', 'chose'] },
  { rime: 'UCK', words: ['buck', 'duck', 'luck', 'muck', 'puck', 'suck', 'tuck', 'truck', 'stuck', 'chuck'] },
  { rime: 'AME', words: ['came', 'dame', 'fame', 'game', 'lame', 'name', 'same', 'tame', 'flame', 'aim', 'claim'] },
  { rime: 'INE', words: ['dine', 'fine', 'line', 'mine', 'nine', 'pine', 'shine', 'vine', 'wine', 'sign'] },
  { rime: 'OOL', words: ['cool', 'fool', 'pool', 'tool', 'school', 'stool', 'rule', 'mule'] },
  { rime: 'EEL', words: ['eel', 'feel', 'heel', 'keel', 'peel', 'reel', 'steel', 'wheel', 'deal', 'heal', 'meal', 'real', 'seal', 'steal', 'zeal'] },
  { rime: 'OUSE', words: ['house', 'louse', 'mouse', 'blouse', 'grouse'] },
  { rime: 'AIR', words: ['air', 'fair', 'hair', 'lair', 'pair', 'stair', 'chair', 'flair', 'bear', 'pear', 'wear', 'swear'] },
  { rime: 'IND', words: ['bind', 'find', 'kind', 'mind', 'blind', 'grind'] },
  { rime: 'OLD', words: ['bold', 'cold', 'fold', 'gold', 'hold', 'mold', 'sold', 'told'] },
  { rime: 'OST', words: ['most', 'host', 'ghost', 'post', 'roast', 'toast', 'coast', 'boast'] },
  { rime: 'OSTA', words: ['cost', 'frost', 'lost'] },
  { rime: 'UST', words: ['bust', 'dust', 'gust', 'just', 'must', 'rust', 'trust', 'crust'] },
  { rime: 'OUND', words: ['bound', 'found', 'ground', 'hound', 'mound', 'pound', 'round', 'sound'] },
  { rime: 'EED', words: ['deed', 'feed', 'need', 'seed', 'weed', 'bleed', 'freed', 'speed', 'bead'] },
  { rime: 'AIL', words: ['bail', 'fail', 'hail', 'jail', 'mail', 'nail', 'pail', 'rail', 'sail', 'tail', 'snail', 'trail', 'ale', 'bale', 'dale', 'gale', 'male', 'pale', 'sale', 'tale', 'whale'] },
  { rime: 'ACE', words: ['ace', 'face', 'lace', 'mace', 'pace', 'race', 'brace', 'place', 'space', 'trace', 'base', 'case', 'chase'] },
  { rime: 'AGE', words: ['age', 'cage', 'page', 'rage', 'sage', 'wage', 'stage'] },
  { rime: 'EEN', words: ['green', 'keen', 'seen', 'teen', 'queen', 'screen', 'bean', 'mean', 'lean', 'clean'] },
  { rime: 'ITCH', words: ['ditch', 'hitch', 'pitch', 'stitch', 'witch'] },
  { rime: 'EAT', words: ['beat', 'eat', 'feat', 'heat', 'meat', 'neat', 'seat', 'treat', 'wheat', 'cheat', 'feet', 'meet', 'fleet', 'greet', 'sheet', 'street', 'sweet'] },
  { rime: 'OTE', words: ['note', 'quote', 'rote', 'tote', 'vote', 'wrote', 'boat', 'coat', 'float', 'goat', 'moat', 'throat'] },
  { rime: 'AKE', words: ['bake', 'cake', 'fake', 'lake', 'make', 'rake', 'take', 'wake', 'snake', 'brake', 'break', 'steak'] },
  { rime: 'IKE', words: ['bike', 'hike', 'like', 'pike', 'strike', 'spike'] },
  { rime: 'OPE', words: ['hope', 'cope', 'dope', 'mope', 'rope', 'slope', 'soap'] },
  { rime: 'UTE', words: ['cute', 'flute', 'mute', 'brute', 'chute', 'boot', 'coot', 'hoot', 'loot', 'root', 'shoot'] },
  { rime: 'OWO', words: ['blow', 'flow', 'glow', 'know', 'low', 'row', 'show', 'slow', 'snow', 'crow', 'throw', 'toe', 'foe', 'hoe', 'woe'] },
  { rime: 'OWU', words: ['cow', 'how', 'now', 'pow', 'vow', 'wow', 'brow', 'plow', 'chow'] },
  { rime: 'AB', words: ['cab', 'dab', 'gab', 'jab', 'lab', 'tab', 'crab', 'grab', 'slab'] },
  { rime: 'OB', words: ['bob', 'cob', 'job', 'lob', 'mob', 'rob', 'sob', 'blob', 'glob'] },
  { rime: 'UB', words: ['cub', 'hub', 'rub', 'sub', 'tub', 'club', 'grub', 'snub', 'stub'] },
  { rime: 'AG', words: ['bag', 'gag', 'hag', 'lag', 'nag', 'rag', 'sag', 'tag', 'wag', 'drag', 'flag', 'snag'] },
  { rime: 'EG', words: ['beg', 'keg', 'leg', 'peg', 'egg'] },
  { rime: 'IG', words: ['big', 'dig', 'fig', 'gig', 'jig', 'pig', 'rig', 'wig', 'twig'] },
  { rime: 'IM', words: ['dim', 'him', 'rim', 'slim', 'swim', 'trim', 'grim', 'prim'] },
  { rime: 'UM', words: ['gum', 'hum', 'mum', 'sum', 'drum', 'plum', 'slum'] },
  { rime: 'UN', words: ['bun', 'fun', 'gun', 'nun', 'pun', 'run', 'sun', 'stun', 'spun'] },
  { rime: 'EN', words: ['den', 'hen', 'men', 'pen', 'ten', 'then', 'when', 'wren', 'zen'] },
  { rime: 'AN', words: ['ban', 'can', 'fan', 'man', 'pan', 'ran', 'tan', 'van', 'plan', 'scan', 'span'] },
  { rime: 'OT', words: ['cot', 'dot', 'got', 'hot', 'jot', 'lot', 'not', 'pot', 'rot', 'shot', 'slot', 'spot'] },
  { rime: 'UT', words: ['but', 'cut', 'gut', 'hut', 'jut', 'nut', 'rut', 'shut', 'strut'] },
  { rime: 'AT', words: ['bat', 'cat', 'fat', 'hat', 'mat', 'pat', 'rat', 'sat', 'chat', 'flat', 'spat'] },
  { rime: 'IT', words: ['bit', 'fit', 'hit', 'kit', 'lit', 'pit', 'sit', 'wit', 'knit', 'split'] },
  { rime: 'ICK', words: ['kick', 'lick', 'nick', 'pick', 'sick', 'tick', 'wick', 'brick', 'click', 'stick', 'trick'] },
  { rime: 'OCK', words: ['dock', 'lock', 'mock', 'rock', 'sock', 'clock', 'flock', 'shock', 'stock'] },
  { rime: 'ECK', words: ['deck', 'neck', 'peck', 'check', 'fleck', 'speck', 'wreck'] },
  { rime: 'ABLE', words: ['able', 'cable', 'fable', 'table', 'stable'] },
  { rime: 'OOF', words: ['goof', 'hoof', 'proof', 'roof', 'aloof'] },
];

// Word -> family index, built once. Every word belongs to exactly one family.
const WORD_TO_FAMILY = new Map();
for (let i = 0; i < FAMILIES.length; i += 1) {
  for (const word of FAMILIES[i].words) WORD_TO_FAMILY.set(word, i);
}

/** The family index of a word, or -1 when the word is not in the list. */
export function familyOf(word) {
  const found = WORD_TO_FAMILY.get(word);
  return found === undefined ? -1 : found;
}

/** True when the word is in the list at all. */
export function isKnownWord(word) {
  return WORD_TO_FAMILY.has(word);
}

/** All the words that rhyme with `word` (its own family, itself included). */
export function rhymesOf(word) {
  const family = familyOf(word);
  return family === -1 ? [] : FAMILIES[family].words;
}

/**
 * The starting letters a correct answer may have for a target word: every
 * first letter in the target's family except the target's own first letter
 * when it is the only word starting that way. Sorted, so a draw is stable.
 */
export function validStartLetters(target) {
  const family = familyOf(target);
  if (family === -1) return [];
  const letters = new Set();
  for (const word of FAMILIES[family].words) {
    if (word !== target) letters.add(word[0]);
  }
  return [...letters].sort();
}

/** How many words the list holds (families included). */
export function wordCount() {
  return WORD_TO_FAMILY.size;
}
