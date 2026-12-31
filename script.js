/* ==========================================================
   An Envelope Full of Our 2026 Memories
   A story of Deon & Akshuuuu

   1 Things you can edit    5 Sparkles, hearts, confetti
   2 Drawing helpers        6 Music
   3 The two characters     7 Building the page
   4 The scenes             8 Opening, reading, replaying
   ========================================================== */
"use strict";

/* ==========================================================
   1. THINGS YOU CAN EDIT
   ========================================================== */

/* TO ADD REAL PHOTOS: make a folder called "photos" next to index.html,
   put the pictures in it, and write the path in `photo`, for example
   photo: "photos/lunch.jpg". While `photo` is empty the drawing is shown. */
const GALLERY = [
  { photo: "", scene: "cafeteria", caption: "Office lunch club",     back: "Sirf do members. Entry closed. 😌" },
  { photo: "", scene: "street",    caption: "Random walks",          back: "Jaana kahin nahi tha, bas chalna tha. ❤️" },
  { photo: "", scene: "may",       caption: "The Akshuuuu mug",      back: "It's not just a mug, it's a memory. 🥹" },
  { photo: "", scene: "nightwalk", caption: "Night walks",           back: "Streetlights, thandi hawa aur hamari baatein. ✨" },
  { photo: "", scene: "sky",       caption: "Bas aise hi baithkar",  back: "Kuch baatein aasmaan ne bhi suni hongi. 🌙" },
  { photo: "", scene: "hug",       caption: "Finally!",              back: "Bahuttt zyada happy wala din. 🤗" }
];

/* Folded notes inside the memory jar */
const JAR_NOTES = [
  { label: "Office gossip",       color: "#ffd3da", text: "Endless office gossip! Jo baatein hui, wo is jar se bahar nahi jaayengi. Promise. 🤫" },
  { label: "Lunch together",      color: "#d9efdc", text: "Lunch toh roz hota hai, but hamare lunch ki baat hi alag thi. Khaana kam, baatein zyada. 😂" },
  { label: "Random walks",        color: "#ddd3f3", text: "No plan, no destination. Bas chalte rahe aur baatein karte rahe. ❤️" },
  { label: "Birthday wishes",     color: "#ffe3b8", text: "Exactly 12 AM! Aur wo customized mug... I still smile when I see it. 🎂" },
  { label: "Unforgettable conversations", color: "#cfe6f5", text: "Kuch conversations khatam ho jaati hain, but unki feeling dil mein reh jaati hai. ❤️" },
  { label: "Aloo paratha",        color: "#fff0b8", text: "1st January, Hauz Khas, aloo paratha aur red chutney. Best opening scene of 2026! 🥔" }
];

/* The twelve months. `mood` is the page colour behind the open book.
   `hearts: true` makes hearts fly when that month is opened. */
const MONTHS = [
  { id: "jan", name: "January", title: "The Aloo Paratha Beginning 🥔", caption: "1st January, Hauz Khas", mood: "#fbe0cc", card: "#fffdf6", hearts: true,
    story: ["Yaarrr, 1st January se hi shuruaat ho gayi thi hamari! Aloo paratha aur red chutney at Hauz Khas Metro Station food court. 😂❤️ And then our daily office lunches, endless office gossip, sharing thoughts, discussing random things... Pata hi nahi chala kab ye chhoti-chhoti cheezein itni special ban gayi."] },
  { id: "feb", name: "February", title: "Work, Memories & 2 Weeks Ghar 🏡", caption: "D2C live! Phir ghar ki chhutti", mood: "#ddd3f3", card: "#efe8fb",
    story: ["MIBL D2C project live hua aur hum dono ne kitna kaam kiya! So much work, so many discussions and office memories. Phir main 2 weeks ke liye apne ghar chali gayi. 🏡❤️"] },
  { id: "mar", name: "March", title: "A Little Sorry 🥺", caption: "Dil se, sorry", mood: "#cbd3e6", card: "#e3e8f3",
    story: ["March mein pata nahi kya hua, suddenly mera behaviour change ho gaya aur maine sab mess up kar diya. Maybe things could have been handled differently. I am genuinely sorry for the things that hurt you. I never wanted our friendship to feel bad. Some months teach us lessons, and March was one of those."] },
  { id: "apr", name: "April", title: "A Little Mystery 🌸", caption: "Kuch toh gossip hua hoga", mood: "#fad9e0", card: "#fde6ea",
    story: ["April ke baare mein honestly mujhe zyada kuch yaad nahi hai. 😂 But I think achha hi hoga wo month, kyunki hum office mein toh saath the! Maybe kuch normal office days, lunch, gossip aur random baatein."] },
  { id: "may", name: "May", title: "Akshuuuu's Birthday 🎂", caption: "Best mug ever", mood: "#ffe0c2", card: "#fffdf6", hearts: true, confetti: true,
    story: ["Mayyy! My birthday month! I still remember you wished me at exactly 12 AM. And that customized mug with 'Akshuuuu' written on it! 🥹❤️ I absolutely loved it. It's not just a mug, it's a memory I'll always cherish. Thank youuu for making my birthday special!"] },
  { id: "jun", name: "June", title: "Lost Memories 🌷", caption: "Ye photo kahan gayi?", mood: "#d6e8d8", card: "#e6f2e4",
    story: ["June ki memories thodi blur hain. Sorryyy! 😂 I don't remember exactly what happened, but I hope there were some beautiful little moments hidden in those days too."] },
  { id: "jul", name: "July", title: "The Emotional Goodbye 💔", caption: "Happy birthday... aur bye", mood: "#d5cdea", card: "#e6def5",
    story: ["Julyyy! Your birthday month, and the month you resigned. Aap Noida chhod kar chale gaye. Honestly, it was such an emotional month for me. Aapka birthday bhi tha aur phir aapka jaana bhi. It felt strange knowing that our everyday office meetings, lunches and random conversations wouldn't be the same anymore. I missed you."] },
  { id: "aug", name: "August", title: "Finally Meeting Again! 🥹", caption: "Bahuttt zyada happy", mood: "#ffe3a8", card: "#fff0c4", hearts: true,
    story: ["August mein jab aapse mili na, I was SOOO happy! Like seriously, bahuttt zyada happy. Seeing you again after everything felt so nice. Kabhi-kabhi kisi se milkar hi mood achha ho jaata hai, and that was one of those moments."] },
  { id: "sep", name: "September", title: "Calls & Conversations 📞", caption: "Hello? Haan, bolo bolo", mood: "#d3e4f3", card: "#fffdf6", hearts: true,
    story: ["September mein hamari calls par baatein hone lagi. Random conversations, sharing things, laughing and talking about everything. Office mein saath nahi the, but conversations were still there. ❤️"] },
  { id: "oct", name: "October", title: "Happy Little Days ✨", caption: "Video call par ludo!", mood: "#fbd3d8", card: "#fde3df", hearts: true, confetti: true,
    story: ["October was genuinely such a good month! Hum khush the, bahut saari achhi baatein thi, and everything felt nice. Video calls, ludo khelna, random walks, masti, laughter and all those little moments. I wish we could save those days somewhere and revisit them whenever we wanted."] },
  { id: "nov", name: "November", title: "Ups & Downs 🍂", caption: "Diwali gifts aur mixed feelings", mood: "#f0d3b0", card: "#f7e2c8",
    story: ["November mein phir se thodi gadbad ho gayi. Things were not perfect again. Kabhi sad, kabhi achha, mixed feelings everywhere. Aur haan, Diwali par humne ek dusre ke liye gifts bhi bheje! 🪔🎁 But I guess every friendship has its ups and downs. Not every month needs to be perfect to be meaningful."] },
  { id: "dec", name: "December", title: "A New Beginning ❤️", caption: "Phir se friends!", mood: "#8d7db8", card: "#fffdf6", hearts: true, confetti: true,
    story: ["December was full of mixed feelings. Thoda sad, thoda happy, but honestly the ending was not good at all. Things got really difficult. But today, on the last day of 2026, one thing makes me happy... WE BECAME FRIENDS AGAIN! 🥹❤️",
            "And that's something I genuinely want to cherish.",
            "I don't know what 2027 has planned for us, but I really hope it brings you endless happiness, success, peace and everything you deserve."] }
];

/* ==========================================================
   2. DRAWING HELPERS (each returns a small piece of SVG)
   ========================================================== */
const INK = "#523729";
const IK = 'class="ik"'; // dark hand-drawn outline
const LINE = 'class="ik" fill="none"';

const R = (x, y, w, h, fill, rx = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
const E = (cx, cy, rx, ry, fill, more = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
const C = (cx, cy, r, fill, more = "") => E(cx, cy, r, r, fill, more);
const P = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const T = (x, y, text, size, fill = INK, more = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${more}>${text}</text>`;

/* Move a drawing to x,y and animate it around that point */
const at = (x, y, cls, inner, delay = 0, style = "") =>
  `<g transform="translate(${x} ${y})"><g class="${cls}" style="--d:${delay}s;${style}">${inner}</g></g>`;
const move = (x, y, inner, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

/* Repeatable "random" numbers, so a scene looks the same every time */
const seeded = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };

const heart = (s = 1, fill = "#e0607d") => `<path transform="scale(${s})" d="M0 9C-14-1-10-12-4-11-1-11 0-8 0-7 0-8 1-11 4-11 10-12 14-1 0 9Z" fill="${fill}"/>`;
const star = (s = 1, fill = "#ffe9a8") => `<path transform="scale(${s})" d="M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z" fill="${fill}"/>`;
const bubble = (w, h, text, fill = "#fff", tail = -1, size = 20) =>
  P(`M${-w / 2 + 12} ${-h}H${w / 2 - 12}Q${w / 2} ${-h} ${w / 2} ${-h + 12}V-12Q${w / 2} 0 ${w / 2 - 12} 0H${tail * w / 4 + 7}L${tail * w / 4 + tail * 5} 12L${tail * w / 4 - 7} 0H${-w / 2 + 12}Q${-w / 2} 0 ${-w / 2} -12V${-h + 12}Q${-w / 2} ${-h} ${-w / 2 + 12} ${-h}Z`, fill, IK) + T(0, -h / 2 + size * .3, text, size);

/* Things that fall from the top: petals, leaves, confetti */
const falling = (n, shape, base = 6) => times(n, i =>
  at(8 + seeded(i) * 384, 0, "a-fall", shape(i), -seeded(i + 40) * base * 1.5, `--t:${base + seeded(i + 80) * base * .6}s;--dx:${Math.round(seeded(i + 9) * 70 - 35)}px`));
const PARTY = ["#e8879d", "#a78fd6", "#f6c667", "#8fc7a8", "#8fb8e0"];
const confetti = n => falling(n, i => R(-3, -5, 6, 10, PARTY[i % 5], 1.5), 5);
const petals = n => falling(n, i => E(0, 0, 6, 3.5, i % 2 ? "#f4a9b9" : "#fbd0d8"), 7);
const leaves = n => falling(n, i => P("M0-8C7-5 7 5 0 9-7 5-7-5 0-8Z", ["#d9743f", "#e6a04a", "#b8573c"][i % 3]), 7);
const floatHearts = (x, y, n = 3, spread = 50) => times(n, i => at(x + (seeded(i + 3) - .5) * spread, y - seeded(i) * 18, "a-rise", heart(.75 + seeded(i + 5) * .5, i % 2 ? "#f08fa5" : "#d9506f"), -i * 1.1));

const plant = (x, y, s = 1) => move(x, y, at(0, -20, "a-sway", P("M0 0C-22-8-24-26-18-34-6-28-2-16 0 0ZM0 0C22-8 24-28 18-36 6-30 2-16 0 0ZM0 0C-9-20-5-38 0-44 6-38 9-20 0 0Z", "#86b592", IK)) + P("M-14-22H14L10 0H-10Z", "#d98f6c", IK), s);
const steam = (x, y) => at(x, y, "a-steam", P("M0 0Q-6-7 0-13T0-26", "none", 'stroke="#fff" stroke-width="3.5" stroke-linecap="round"')) + at(x + 11, y, "a-steam", P("M0 0Q-6-7 0-13T0-26", "none", 'stroke="#fff" stroke-width="3.5" stroke-linecap="round"'), -1.2);
const lights = y => P(`M0 ${y}Q100 ${y + 34} 200 ${y}T400 ${y}`, "none", `stroke="${INK}" stroke-width="1.6"`) +
  times(13, i => { const x = 16 + i * 31, k = Math.sin(((x % 200) / 200) * Math.PI) * 17 * (x < 200 ? 1 : -1); return at(x, y + k + 5, "a-twinkle", C(0, 0, 4.5, PARTY[i % 5]), -i * .4); });
const laptop = (x, y, fill = "#cfc6de") => move(x, y, R(-34, -44, 68, 44, fill, 5, IK) + move(0, -21, heart(.8, "#fff")) + R(-41, -3, 82, 7, "#b3a7c7", 3, IK));
const phone = R(-5, -12, 10, 22, "#4a4460", 3, IK) + R(-3, -9, 6, 13, "#bfe0f2", 1);
const cup = (fill, text = "") => R(-11, -13, 22, 24, fill, 4, IK) + P("M11-8Q21-7 19 1 17 7 11 6", "none", IK) + T(0, 4, text, 10);
const flame = d => at(0, 0, "a-pulse", P("M0 0C-6-4-3-11 0-15 3-11 6-4 0 0Z", "#ffb347"), d);
const cake = (x, y, s = 1, words = "") => move(x, y,
  E(0, 0, 56, 9, "#fff", IK) + R(-42, -34, 84, 34, "#f7b9c4", 7, IK) + P("M-42-26Q-32-13-21-26T0-26 21-26 42-26V-34H-42Z", "#fff6ea", IK) +
  R(-27, -60, 54, 26, "#e9defa", 6, IK) + P("M-27-53Q-18-43-9-53T9-53 27-53V-60H-27Z", "#fff6ea", IK) +
  times(3, i => R(-16 + i * 14, -75, 4, 15, PARTY[i]) + move(-14 + i * 14, -76, flame(-i * .4))) + T(0, -6, words, 14), s);
const balloon = (x, y, fill, d) => at(x, y, "a-sway", P("M0 22Q-7 55 3 86", "none", `stroke="${INK}" stroke-width="1.4"`) + P("M0 22C-20 12-20-20 0-22 20-20 20 12 0 22ZM-4 27 0 21 4 27Z", fill, IK) + E(-7, -9, 3.5, 6, "#ffffff90"), d);
const paratha = (x, y) => move(x, y, E(0, 0, 36, 9, "#fff", IK) + E(0, -4, 27, 7, "#e9b362", IK) + E(-9, -5, 5, 1.8, "#b9762f") + E(7, -3, 6, 2, "#b9762f") + E(4, -7, 3, 1, "#b9762f") + R(-5, -9, 9, 5, "#fff3b0", 1.5));
const firework = (x, y, fill, d, s = 1) => at(x, y, "a-burst", move(0, 0, times(12, i => `<g transform="rotate(${i * 30})">${R(-1.5, -34, 3, i % 2 ? 15 : 21, fill, 1.5)}${C(0, i % 2 ? -26 : -39, 2.6, "#fff6d8")}</g>`), s), d);
const skyStars = n => times(n, i => at(8 + seeded(i) * 384, 8 + seeded(i + 60) * 150, "a-twinkle", C(0, 0, 1 + seeded(i + 20) * 1.6, "#fff3cf"), -i * .37));
const moon = (x, y) => C(x, y, 38, "#fff3cf22") + C(x, y, 28, "#fff3cf30") + C(x, y, 20, "#fff3cf") + C(x - 6, y - 4, 4, "#f0dcae") + C(x + 6, y + 6, 3, "#f0dcae");

/* ==========================================================
   3. THE TWO CHARACTERS
   Same face, same proportions in every scene; only pose and mood change.
   Feet are at 0,0 and the figure is about 156 units tall.
   ========================================================== */
const CAST = {
  akshu: { hair: "#6b4233", skin: "#f5cba7", top: "#f08fa5", trim: "#fff3ea", pants: "#8f84bd", shoe: "#fff3ea" },
  deon:  { hair: "#3c2d33", skin: "#e9b98f", top: "#8fa9d9", trim: "#e4ecfa", pants: "#8a6552", shoe: "#fdf3df" }
};

/* A soft arm or leg: thick line with a thinner coloured line on top */
function limb(dx, dy, width, color, side = 0) {
  const d = `M0 0Q${dx / 2 + side * 7} ${dy / 2 + Math.abs(side) * 5} ${dx} ${dy}`;
  const s = (c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return s(INK, width + 3.6) + s(color, width);
}

function face(mood, look) {
  const soft = 'fill="none" stroke="#523729" stroke-width="2.6" stroke-linecap="round"';
  const open = at(look, 3, "a-blink", [-11, 11].map(x => E(x, 0, 3.7, 4.8, INK) + C(x + 1.2, -1.7, 1.5, "#fff")).join(""), -Math.abs(look));
  const shut = `<path d="M${look - 16} 5q5-7 10 0M${look + 6} 5q5-7 10 0" ${soft}/>`;
  const mouths = {
    happy: `<path d="M${look - 6} 12q6 7 12 0" ${soft}/>`,
    laugh: P(`M${look - 8} 11h16q-1 11-8 11-7 0-8-11Z`, "#a83f55", IK),
    calm:  `<path d="M${look - 5} 13q5 4 10 0" ${soft}/>`,
    sad:   `<path d="M${look - 5} 17q5-6 10 0M${look - 17}-6l9-4M${look + 17}-6l-9-4" ${soft}/>`,
    wow:   E(look, 15, 4, 5, "#a83f55", IK)
  };
  const eyesShut = mood === "laugh" || mood === "hug";
  return (eyesShut ? shut : open) + (mouths[mood] || mouths.happy) +
    E(look - 19, 12, 5.5, 3.6, "#f28b9b8c") + E(look + 19, 12, 5.5, 3.6, "#f28b9b8c") +
    (mood === "sad" ? at(look - 13, 10, "a-tear", P("M0-4C4 1 4 5 0 6-4 5-4 1 0-4Z", "#8cc3ea")) : "");
}

/* who, then options: x, y, s(cale), mood, look, tilt, back, walk, sit,
   L and R arms: { to:[x,y], c:"animation class", hold:"svg in the hand", d:delay } */
function person(who, o) {
  const k = o.frock ? { ...CAST[who], top: "#ffd23f", pants: CAST[who].skin } : CAST[who], look = o.look || 0, d = o.d || 0, girl = who === "akshu";

  const legs = [-9, 9].map((x, i) => at(x, -38, o.walk ? "a-leg" : "", limb(0, o.sit ? 27 : 33, 11, k.pants) + E(o.back ? 0 : (look ? Math.sign(look) * 3 : (i ? 2 : -2)), o.sit ? 30 : 36, 9.5, 5.5, k.shoe, IK), i ? -.45 : 0)).join("");
  const body = o.frock
    ? P("M-13-86Q-18-70-15-62L-31-31Q0-22 31-31L15-62Q18-70 13-86Z", k.top, IK) + P("M-29-35Q0-26 29-35", "none", 'stroke="#fff6d6" stroke-width="3.5"') + P("M-15-62Q0-57 15-62", "none", 'stroke="#e8973a" stroke-width="4"') + P("M-9-84Q0-74 9-84", "none", 'stroke="#fff6d6" stroke-width="4" stroke-linecap="round"')
    : P("M-14-86Q-22-60-20-36 0-29 20-36 22-60 14-86Z", k.top, IK) +
    (o.back ? "" : girl ? P("M-10-83Q0-71 10-83", "none", `stroke="${k.trim}" stroke-width="4" stroke-linecap="round"`) + move(0, -56, heart(.7, k.trim))
                        : P("M-6-79V-66M6-79V-66", "none", `stroke="${k.trim}" stroke-width="2.6" stroke-linecap="round"`) + P("M-11-47H11L13-37H-13Z", "#7b97cb", IK));

  const arm = (side, a) => {
    a = a || {};
    const [hx, hy] = a.to || [side * 25, -44], dx = hx - side * 15, dy = hy + 77;
    return at(side * 15, -77, a.c || (o.walk ? "a-leg" : ""), limb(dx, dy, 9.5, o.frock ? k.skin : k.top, side) + (o.frock ? C(side, 1, 9, k.top, IK) : "") + C(dx, dy, 6, k.skin, IK) + (a.hold ? move(dx, dy, a.hold) : ""), a.d ?? (side < 0 && o.walk ? -.45 : 0), a.m ? `--m:${a.m}deg` : "");
  };

  /* Hair: long with a bow for Akshu, short and messy for Deon */
  const onHead = inner => at(0, -84, "a-nod", move(0, -29, inner, 1, o.tilt || 0), d);
  const longHair = P("M-34-2C-39-41 39-41 34-2 35 18 41 34 33 47 20 54-20 54-33 47-41 34-35 18-34-2Z", k.hair, IK);
  const bow = move(21, -28, P("M0 0C-6-11-17-9-15 0-17 9-6 11 0 0 6-11 17-9 15 0 17 9 6 11 0 0Z", "#d9506f", IK) + C(0, 0, 3.6, "#b8425f", IK), .95, 18);
  const messy = "M-32 1C-37-23-22-38-3-37 1-44 10-43 8-36 26-35 37-20 32 1";
  let head;
  if (o.back) {
    head = girl ? longHair + P("M-14 14Q-12 32-15 44M4 10Q6 30 3 46M19 14Q19 30 22 42", "none", 'stroke="#53311f" stroke-width="2" stroke-linecap="round"') + bow
                : E(-31, 6, 5, 7, k.skin, IK) + E(31, 6, 5, 7, k.skin, IK) + P(messy + " 32 22 18 30 0 30-18 30-32 22-32 1Z", k.hair, IK);
  } else {
    head = E(-31, 6, 5, 6.5, k.skin, IK) + E(31, 6, 5, 6.5, k.skin, IK) + E(0, 2, 31, 29, k.skin, IK) + face(o.mood || "happy", look) +
      (girl ? P("M-33 5C-37-26-19-37 0-37 19-37 37-26 33 5 30-8 22-13 12-18 3-12-13-8-24-8-29-5-31 0-33 5Z", k.hair, IK) + bow
            : P(messy + " 29-6 27-10 24-14L15-8 9-16 0-8-8-15-17-7-24-14C-28-9-30-5-32 1Z", k.hair, IK));
  }

  const inner = (girl && !o.back ? onHead(longHair) : "") + legs + body + (o.back ? arm(-1, o.L) + arm(1, o.R) + onHead(head) : onHead(head) + arm(-1, o.L) + arm(1, o.R));
  return move(o.x, o.y, at(0, 0, o.still ? "" : "a-bob", inner, d), o.s || 1);
}
const A = o => person("akshu", o);
const D = o => person("deon", o);

/* ==========================================================
   4. THE SCENES (each is a 400 x 300 drawing)
   ========================================================== */
const table = (y, fill = "#c98f64") => R(38, y, 324, 15, fill, 7, IK) + R(66, y + 15, 12, 90, fill, 0, IK) + R(322, y + 15, 12, 90, fill, 0, IK);
const room = (wall, floor, y = 226) => R(0, 0, 400, 300, wall) + R(0, y, 400, 300 - y, floor) + R(0, y, 400, 5, "#ffffff80");
const building = (x, w, h, fill, win = "#fff3cf", base = 226) => R(x, base - h, w, h, fill, 4) +
  times(Math.floor(w / 22) * Math.floor(h / 30), i => { const cols = Math.floor(w / 22); return R(x + 8 + (i % cols) * 21, base - h + 12 + Math.floor(i / cols) * 28, 10, 14, win, 2); });
const tree = (x, y, s, fill) => move(x, y, R(-6, -60, 12, 60, "#9b7253", 4) + at(0, -56, "a-sway", C(0, -34, 36, fill) + C(-24, -14, 25, fill) + C(24, -14, 25, fill) + C(-10, -44, 9, "#ffffff40")), s);
const lamp = (x, y) => C(x, y - 176, 62, "#ffe9a81c") + C(x, y - 176, 40, "#ffe9a82e") + P(`M${x - 14} ${y - 172}L${x - 62} ${y}H${x + 62}L${x + 14} ${y - 172}Z`, "#ffe9a824") +
  R(x - 3, y - 170, 6, 170, "#3a2f55") + R(x - 13, y - 186, 26, 20, "#fff0b8", 7, `stroke="#3a2f55" stroke-width="3"`) + E(x, y, 13, 4, "#3a2f55");
const benchSeat = (y, fill = "#a97450") => R(66, y, 268, 11, fill, 5, IK) + R(88, y + 11, 9, 34, INK, 3) + R(303, y + 11, 9, 34, INK, 3);
const benchBack = y => R(72, y - 48, 256, 12, "#b98560", 5, IK) + R(72, y - 28, 256, 12, "#b98560", 5, IK);

const SCENES = {
  /* Title picture: hello from both of them */
  hello: () => R(0, 0, 400, 300, "#fde6df") + at(200, 150, "a-spin", times(12, i => `<g transform="rotate(${i * 30})">${P("M0 0L-26-320H26Z", "#fff3e4")}</g>`)) +
    E(200, 292, 230, 34, "#d6e8d0") + plant(46, 280, 1.1) + plant(356, 280, 1.1) +
    D({ x: 140, y: 280, s: 1.12, look: 3, L: { to: [-38, -108], c: "a-wave" } }) + A({ x: 258, y: 280, s: 1.12, look: -3, mood: "laugh", d: -.8, R: { to: [38, -108], c: "a-wave", d: -.4 } }) +
    floatHearts(200, 120, 4, 40) + move(136, 60, R(-36, -20, 72, 28, "#fff", 6, IK) + T(0, 1, "Deon", 23), 1, -4) + move(262, 60, R(-48, -20, 96, 28, "#fff", 6, IK) + T(0, 1, "Akshuuuu", 23), 1, 4),

  jan: () => room("#fde0c6", "#e8c39c") + R(0, 0, 400, 54, "#d9506f") + times(10, i => P(`M${i * 40} 54h40v8a20 18 0 0 1-40 0Z`, i % 2 ? "#fff3ea" : "#f08fa5", IK)) +
    T(200, 38, "Food Court", 32, "#fff") + move(50, 124, C(0, 0, 25, "#fff", IK) + C(0, 0, 18, "#f6c667") + T(0, 8, "M", 24)) + T(50, 166, "Hauz Khas", 17) + move(344, 128, R(-34, -26, 68, 52, "#fff", 5, IK) + T(0, -6, "1 Jan", 20, "#b8425f") + T(0, 15, "2026", 20)) +
    D({ x: 134, y: 284, s: 1.12, mood: "laugh", look: 4, R: { to: [22, -97], c: "a-munch", m: 45, hold: P("M-7-6 8-8 4 7Z", "#e9b362", IK) } }) +
    A({ x: 268, y: 284, s: 1.12, mood: "laugh", look: -4, d: -1, L: { to: [-22, -97], c: "a-munch", m: -45, d: -1.1, hold: P("M7-6-8-8-4 7Z", "#e9b362", IK) } }) +
    table(226) + paratha(134, 223) + paratha(268, 223) + P("M184 211H218Q216 227 201 227 186 227 184 211Z", "#fff", IK) + E(201, 211, 17, 5, "#cf3b32", IK) + steam(120, 208) + steam(260, 208) +
    at(200, 108, "a-rise", T(0, 0, "hahaha!", 24, "#b8425f")),

  feb: () => /* busy office first, then 2 weeks at home */
    `<g class="a-second">${R(0, 0, 400, 300, "#fdeccb") + C(66, 60, 27, "#ffd98a") + P("M0 236Q110 206 230 230T400 222V300H0Z", "#bcd9ae") + P("M250 244Q190 262 150 300H270Q270 262 292 244Z", "#ecd2a8") + tree(366, 246, 1.1, "#86b592") +
      R(228, 148, 104, 98, "#f7c9b0", 3, IK) + P("M214 152 280 98 346 152Z", "#c9604f", IK) + R(262, 194, 34, 52, "#9b7253", 4, IK) + C(289, 222, 2.5, "#ffe9a8") + R(236, 166, 20, 20, "#fff3cf", 2, IK) + R(303, 166, 20, 20, "#fff3cf", 2, IK) + move(280, 134, heart(1.1, "#fff")) + move(280, 182, R(-25, -14, 50, 20, "#fff", 4, IK) + T(0, 2, "Ghar", 19)) +
      A({ x: 128, y: 288, s: 1.12, walk: true, mood: "laugh", look: 5, R: { to: [28, -46], c: "a-none", hold: P("M-7 5Q0-8 7 5", "none", IK) + R(-17, 5, 34, 30, "#a78fd6", 5, IK) + P("M-8 5V35M8 5V35", "none", IK) } }) + at(142, 88, "a-bob", bubble(150, 40, "2 weeks ki chhutti!", "#fff", -1, 22))}</g>` +
    `<g class="a-first">${room("#e6def5", "#cbbde6") + R(30, 34, 84, 74, "#cfe6f5", 5, IK) + P("M72 34V108M30 71H114", "none", IK) + move(200, 50, R(-74, -26, 148, 40, "#fff0b8", 8, IK) + T(0, 3, "D2C is LIVE!", 27, "#b8425f"), 1, -2) +
    R(292, 40, 76, 6, "#b98560", 2, IK) + R(300, 16, 12, 24, "#e8879d", 1, IK) + R(312, 20, 10, 20, "#8fc7a8", 1, IK) + plant(346, 40, .55) + confetti(14) +
    D({ x: 104, y: 288, s: 1.1, look: 4, mood: "happy", R: { to: [22, -62], c: "a-type" }, L: { to: [-22, -62], c: "a-type", d: -.2 } }) + A({ x: 298, y: 288, s: 1.1, look: -4, mood: "laugh", d: -.9, R: { to: [22, -62], c: "a-type", d: -.1 }, L: { to: [-22, -62], c: "a-type", d: -.3 } }) +
    table(232) + laptop(104, 231) + laptop(298, 231, "#f3b4c0") + move(201, 221, cup("#fff")) + steam(197, 206)}</g>`,

  mar: () => room("#c9d0e3", "#aab3cd", 236) + R(24, 24, 188, 176, "#fff", 6, IK) +
    `<svg x="34" y="34" width="168" height="156" viewBox="0 0 168 156">${R(0, 0, 168, 156, "#8d9abf")}${building(8, 44, 70, "#74809f", "#f6dca0", 156)}${building(58, 50, 100, "#7e8aac", "#f6dca0", 156)}${building(114, 48, 60, "#74809f", "#f6dca0", 156)}${times(26, i => at(seeded(i) * 180, 0, "a-rain", R(0, 0, 2, 13, "#e3ecfa", 1), -seeded(i + 30) * 2, `--t:${.8 + seeded(i + 7) * .6}s`))}</svg>` +
    P("M118 34V190M34 112H202", "none", 'stroke="#fff" stroke-width="7"') + R(14, 200, 208, 12, "#fff", 4, IK) + plant(48, 200, .7) +
    at(300, 66, "a-bob", P("M-44 16C-62 12-54-14-34-10-28-32 6-32 12-14 34-22 50 14 32 16Z", "#eef1f8", IK)) + times(5, i => at(272 + i * 14, 92, "a-tear", R(0, 0, 3, 9, "#7fa6d6", 1.5), -i * .5)) +
    A({ x: 298, y: 290, s: 1.18, mood: "sad", look: -3, tilt: -5, L: { to: [-14, -53] }, R: { to: [14, -53] } }) +
    at(298, 224, "a-bob", move(0, 0, R(-37, -26, 74, 56, "#fffdf6", 3, IK) + T(0, -3, "I'm sorry", 21, "#b8425f") + P("M-26 8H26M-26 17H10", "none", 'stroke="#b9a99c" stroke-width="2" stroke-linecap="round"') + move(23, 18, heart(.6)), 1, -4)) +
    move(120, 268, R(-26, -15, 52, 30, "#fbe3e4", 3, IK) + P("M-26-15 0 5 26-15", "none", IK) + move(0, 3, heart(.7)), 1, 6),

  apr: () => room("#fde4e8", "#eac7b8") + R(150, 22, 100, 78, "#fff", 5, IK) + R(150, 22, 100, 24, "#e8879d", 5, IK) + T(200, 41, "April", 22, "#fff") + at(200, 74, "a-pulse", T(0, 13, "???", 36, "#6f5aa3")) + petals(14) +
    D({ x: 142, y: 288, s: 1.12, look: 5, tilt: 7, mood: "happy", R: { to: [20, -92], hold: "" } }) + A({ x: 258, y: 288, s: 1.12, look: -5, tilt: -7, mood: "laugh", d: -1, L: { to: [-13, -90] } }) +
    table(232) + laptop(74, 231, "#b9cdea") + laptop(326, 231, "#f3b4c0") + move(200, 221, cup("#fff")) + steam(196, 206) + at(90, 104, "a-bob", bubble(106, 38, "pata hai kya...", "#fff", 1, 18)) + at(318, 100, "a-bob", bubble(92, 38, "nahi yaar!", "#fff0b8", -1, 21), -1.3),

  may: () => room("#ffe6cf", "#f0c3a5", 240) + P("M0 18Q200 74 400 18", "none", IK) + times(9, i => { const x = 28 + i * 43, y = 18 + 28 * (1 - ((x - 200) / 200) ** 2); return P(`M${x - 13} ${y - 1}H${x + 13}L${x} ${y + 25}Z`, PARTY[i % 5], IK); }) +
    balloon(36, 98, "#e8879d", 0) + balloon(366, 92, "#a78fd6", -1) + balloon(196, 88, "#f6c667", -2) + confetti(18) +
    D({ x: 88, y: 286, s: 1.1, look: 5, mood: "happy", R: { to: [44, -84], c: "a-give" } }) + A({ x: 322, y: 286, s: 1.1, look: -5, mood: "laugh", d: -.6, L: { to: [-25, -92], c: "a-wave" }, R: { to: [25, -92], c: "a-wave" } }) +
    R(196, 236, 88, 10, "#fff", 4, IK) + R(204, 246, 72, 54, "#e9defa", 0, IK) + cake(240, 236, .92) +
    at(163, 188, "a-give", P("M32-15Q54-13 50 5 46 19 32 16", "none", 'stroke="#523729" stroke-width="10"') + P("M32-15Q54-13 50 5 46 19 32 16", "none", 'stroke="#fff" stroke-width="6"') + P("M-34-26H34V20Q34 28 26 28H-26Q-34 28-34 20Z", "#fff", IK) + T(0, 4, "AKSHUUUU", 13.5, "#b8425f") + move(0, 17, heart(.7))) +
    move(158, 134, R(-33, -18, 66, 26, "#523729", 6) + T(0, 1, "12:00 AM", 15.5, "#ffe9a8")),

  jun: () => room("#dcecdc", "#bcd6bd", 250) + petals(9) +
    A({ x: 200, y: 246, s: 1.12, mood: "wow", look: 4, tilt: -5, R: { to: [35, -100], c: "a-wave" } }) +
    P("M200 176Q120 152 44 172V282Q120 264 200 286 280 264 356 282V172Q280 152 200 176Z", "#a9785a", IK) + P("M200 170Q124 148 52 166V272Q124 254 200 278 276 254 348 272V166Q276 148 200 170Z", "#fffdf6", IK) + P("M200 170V278", "none", IK) +
    move(122, 214, R(-46, -36, 92, 70, "#f3ede0", 2, 'stroke="#b29c89" stroke-width="2.5" stroke-dasharray="7 6"') + at(0, 0, "a-pulse", T(0, 18, "?", 62, "#d9506f")), 1, -3) +
    move(282, 210, R(-31, -32, 62, 62, "#fff", 2, IK) + R(-25, -26, 50, 42, "#cfe6f5") + P("M0 14V-4", "none", 'stroke="#5da98c" stroke-width="4"') + P("M-9-20Q-4-14 0-20 4-14 9-20 13-3 0-2-13-3-9-20Z", "#e8879d", IK), 1, 5) + T(284, 262, "kahan gayi photo?", 18, "#7a5b4a", 'transform="rotate(4 284 262)"') +
    at(140, 218, "a-give", move(0, 0, C(0, 0, 21, "#cfe6f566", 'stroke="#6f5aa3" stroke-width="5"') + P("M15 15 36 36", "none", 'stroke="#6f5aa3" stroke-width="8" stroke-linecap="round"'))),

  jul: () => /* first the birthday, then it fades into the goodbye */
    `<g class="a-second">${R(0, 0, 400, 300, "#d9cbea") + C(330, 74, 34, "#fbd3b8") + P("M0 240Q200 222 400 240V300H0Z", "#c3b0d8") + building(22, 116, 190, "#8f84bd", "#ffe9a8", 246) + R(34, 34, 92, 24, "#fff", 4, IK) + T(80, 52, "Our Office", 20) + R(66, 206, 30, 40, "#523729", 4) +
      A({ x: 168, y: 288, s: 1.02, mood: "sad", look: 5, R: { to: [34, -106], c: "a-wave" } }) +
      D({ x: 304, y: 288, s: 1.02, mood: "calm", look: -5, d: -1, L: { to: [-34, -106], c: "a-wave", d: -.5 }, R: { to: [27, -42], hold: P("M-6 4Q0-7 6 4", "none", IK) + R(-17, 4, 34, 25, "#c98f64", 4, IK) } }) + at(236, 96, "a-pulse", heart(1.5, "#d9506f") + P("M1-11-4-3 4 1-1 9", "none", 'stroke="#fff" stroke-width="2.4"')) + T(236, 134, "I'll miss you", 22)}</g>` +
    `<g class="a-first">${R(0, 0, 400, 300, "#fbe0d5") + R(0, 236, 400, 64, "#e8b9a8") + balloon(56, 96, "#8fa9d9", 0) + balloon(344, 96, "#f6c667", -1) + balloon(98, 160, "#e8879d", -2) + confetti(12) + T(204, 72, "Happy Birthday Deon!", 33, "#b8425f") + table(238) + cake(200, 238, 1.65, "Deon")}</g>`,

  aug: () => R(0, 0, 400, 300, "#cfe8f6") + C(340, 50, 26, "#ffe08a") + at(110, 44, "a-bob", P("M-34 12C-48 10-42-10-26-8-20-22 6-22 10-10 28-14 38 10 24 12Z", "#fff")) +
    building(10, 80, 118, "#f3b4c0", "#fff", 214) + building(180, 92, 92, "#d3c6ee", "#fff", 214) + building(300, 90, 126, "#f7cf9f", "#fff", 214) + tree(136, 214, .95, "#86b592") + tree(286, 214, .85, "#9ccaa0") +
    R(0, 212, 400, 88, "#8f8a9c") + R(0, 212, 400, 9, "#e8ddd0") + times(5, i => R(12 + i * 84, 246, 44, 5, "#fff", 2)) + R(0, 274, 400, 26, "#eadccb") + R(0, 274, 400, 4, "#cdbba6") +
    /* the white car drives in, waits, and drives off with both of them */
    at(262, 270, "a-car", E(0, 0, 122, 7, "#5237292e") +
      P("M-122-24V-54Q-120-68-98-71L-76-116Q-70-128-56-128H40Q54-128 62-117L86-73Q118-69 121-50V-24Q121-16 112-16H-113Q-122-16-122-24Z", "#fff", IK) +
      `<svg x="-66" y="-119" width="58" height="48" viewBox="0 0 58 48">${R(0, 0, 58, 48, "#cfe6f5")}${at(0, 0, "a-seat", A({ x: 29, y: 98, s: .62, frock: true, mood: "laugh", look: 4 }))}</svg>` + R(-66, -119, 58, 48, "none", 7, IK) +
      `<svg x="0" y="-119" width="54" height="48" viewBox="0 0 54 48">${R(0, 0, 54, 48, "#cfe6f5")}${D({ x: 26, y: 98, s: .62, mood: "happy", look: 3 })}</svg>` + R(0, -119, 54, 48, "none", 7, IK) +
      P("M-4-70V-18M-70-70V-30M58-70V-30M-122-40H121", "none", 'stroke="#d8cfc6" stroke-width="2"') + R(-24, -60, 14, 4, "#b9aca0", 2) + R(40, -60, 14, 4, "#b9aca0", 2) + E(114, -52, 6, 8, "#ffe9a8", IK) + R(-122, -58, 8, 14, "#d9506f", 3, IK) +
      [-70, 72].map(x => at(x, -17, "a-wheel", C(0, 0, 20, "#4a4155", IK) + C(0, 0, 10, "#e6e1ea", IK) + P("M-9 0H9M0-9V9", "none", 'stroke="#8f8a9c" stroke-width="2.4"'))).join("") + at(-4, -140, "a-seat", floatHearts(0, 0, 3, 60))) +
    at(74, 292, "a-board", A({ x: 0, y: 0, s: 1.06, frock: true, mood: "happy", look: 4, R: { to: [36, -106], c: "a-wave" } })) + T(200, 34, "finallyyy!", 30, "#b8425f"),

  hug: () => R(0, 0, 400, 300, "#ffeab8") + at(200, 140, "a-spin", times(14, i => `<g transform="rotate(${i * 360 / 14})">${P("M0 0L-24-340H24Z", "#fff5d6")}</g>`)) + E(200, 296, 250, 40, "#b9d9b0") +
    times(9, i => move(20 + i * 45, 282 + (i % 2) * 8, R(-1.5, -14, 3, 14, "#5da98c") + times(5, j => `<g transform="translate(0 -17) rotate(${j * 72})">${E(0, -5, 3.5, 5, PARTY[i % 4])}</g>`) + C(0, -17, 3, "#fff3cf"))) +
    /* arms reach round each other */
    D({ x: 169, y: 278, s: 1.22, mood: "hug", tilt: 9, look: 4, still: true, L: { to: [6, -60] }, R: { to: [52, -62] } }) + A({ x: 232, y: 278, s: 1.22, mood: "hug", tilt: -9, look: -4, still: true, R: { to: [-4, -52] }, L: { to: [-50, -56] } }) +
    at(200, 74, "a-pulse", heart(2.4)) + floatHearts(110, 130, 3, 60) + floatHearts(296, 130, 3, 60) + T(200, 40, "finallyyy!", 30, "#b8425f"),

  sep: () => R(0, 0, 400, 300, "#d6e4f5") + P("M212 0H400V300H188Z", "#fbdde2") + P("M212 0 188 300", "none", 'stroke="#fff" stroke-width="7"') + at(60, 50, "a-twinkle", star(1.2, "#fff")) + at(150, 34, "a-twinkle", star(.8, "#fff"), -1) + at(348, 40, "a-twinkle", star(1.1, "#fff"), -.6) +
    plant(30, 292, 1) + plant(374, 292, 1) +
    D({ x: 102, y: 290, s: 1.18, mood: "happy", look: 4, L: { to: [-37, -103], hold: move(2, -4, phone, 1, 12) } }) + A({ x: 298, y: 290, s: 1.18, mood: "laugh", look: -4, d: -1, R: { to: [37, -103], hold: move(-2, -4, phone, 1, -12) } }) +
    P("M150 176Q175 160 200 176T250 176", "none", 'stroke="#fff" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"') + times(3, i => at(200, 172, "a-send", heart(1.1, i % 2 ? "#f08fa5" : "#d9506f"), -i)) +
    at(108, 74, "a-bob", bubble(112, 38, "aur batao!", "#fff", -1, 23)) + at(292, 70, "a-bob", bubble(116, 38, "suno na...", "#fff0b8", 1, 23), -1.4),

  oct: () => { /* each video window shows the other person */
    const video = (x, who, name, bg) => move(x, 14, `<svg width="104" height="76" viewBox="0 0 104 76">${R(0, 0, 104, 76, bg)}${person(who, { x: 52, y: 146, s: .92, mood: "laugh" })}</svg>` + R(0, 0, 104, 76, "none", 7, 'stroke="#523729" stroke-width="4"') + at(12, 12, "a-twinkle", C(0, 0, 4.5, "#e5484d")) + R(58, 58, 42, 14, "#523729", 4) + T(79, 69, name, 11.5, "#fff"));
    const ludo = [["#e5676f", -1, -1], ["#6fb98f", 1, -1], ["#f4c04e", -1, 1], ["#6b9fd8", 1, 1]].map(([f, a, b]) => R(a < 0 ? -36 : 10, b < 0 ? -36 : 10, 26, 26, f) + C(a * 23, b * 23, 9, "#fff") + C(a * 23, b * 23, 4.5, f, IK)).join("");
    return R(0, 0, 400, 300, "#dbe6f7") + P("M212 0H400V300H188Z", "#fde0e4") + P("M212 0 188 300", "none", 'stroke="#fff" stroke-width="7"') +
      D({ x: 84, y: 292, s: 1.08, look: 4, mood: "laugh", L: { to: [-22, -62], c: "a-type" }, R: { to: [22, -62], c: "a-type", d: -.2 } }) + A({ x: 316, y: 292, s: 1.08, look: -4, mood: "laugh", d: -1, L: { to: [-22, -62], c: "a-type", d: -.3 }, R: { to: [36, -106], c: "a-wave" } }) +
      video(32, "akshu", "Akshuuuu", "#fbd0d8") + video(264, "deon", "Deon", "#c5d6f2") +
      R(14, 238, 372, 15, "#c98f64", 7, IK) + R(36, 253, 12, 60, "#c98f64", 0, IK) + R(352, 253, 12, 60, "#c98f64", 0, IK) + laptop(84, 237, "#b9cdea") + laptop(316, 237, "#f3b4c0") +
      at(200, 164, "a-bob", R(-41, -41, 82, 82, "#fff", 6, IK) + ludo + P("M-10-36V36M10-36V36M-36-10H36M-36 10H36", "none", 'stroke="#c9bdb2" stroke-width="1.5"') + move(0, 1, heart(1))) + T(200, 112, "Ludo time!", 23, "#b8425f") +
      at(200, 225, "a-pulse", move(0, 0, R(-11, -11, 22, 22, "#fff", 5, IK) + [[-5, -5], [5, -5], [0, 0], [-5, 5], [5, 5]].map(([a, b]) => C(a, b, 2, INK)).join(""), 1, 10)); },

  nov: () => { /* Diwali gifts first, then the quiet autumn bench */
    const gift = (fill, tie) => R(-17, -13, 34, 27, fill, 3, IK) + R(-20, -18, 40, 10, tie, 3, IK) + R(-3.5, -18, 7, 32, tie) + P("M0-18C-14-32-20-18 0-18 20-18 14-32 0-18Z", tie, IK);
    const diya = (x, d) => move(x, 288, at(0, -9, "a-pulse", P("M0 0C-6-5-4-13 0-19 4-13 6-5 0 0Z", "#ffc04d") + C(0, -6, 13, "#ffc04d30"), d) + P("M-14-9H14Q11 5 0 5-11 5-14-9Z", "#c9694a", IK));
    return `<g class="a-second">${R(0, 0, 400, 300, "#fbe3c4") + C(320, 70, 32, "#f9c98e") + P("M0 226Q110 200 220 222T400 212V300H0Z", "#dfae74") + tree(70, 262, 1.9, "#d9743f") + tree(368, 240, 1.15, "#e6a04a") + times(12, i => move(16 + i * 33, 282 + seeded(i) * 12, P("M0-6C6-3 6 3 0 7-6 3-6-3 0-6Z", ["#d9743f", "#b8573c", "#e6a04a"][i % 3]), 1, i * 40)) +
    benchBack(232) + benchSeat(232) + D({ x: 138, y: 270, s: 1.1, sit: true, mood: "calm", look: -4, L: { to: [-10, -44] }, R: { to: [10, -44] } }) + A({ x: 264, y: 270, s: 1.1, sit: true, mood: "sad", look: -4, d: -1.2, L: { to: [-10, -44] }, R: { to: [10, -44] } }) +
    at(201, 216, "a-bob", heart(1.3, "#e8879d")) + leaves(13)}</g>` +
    `<g class="a-first">${R(0, 0, 400, 300, "#43306b") + R(0, 226, 400, 74, "#6b4a86") + skyStars(20) + lights(16) + firework(66, 92, "#ffe08a", -.5, .8) + firework(338, 90, "#ffb3c1", -1.7, .8) + T(200, 84, "Happy Diwali", 36, "#ffe08a") +
      D({ x: 82, y: 280, s: 1.08, mood: "happy", look: 5, R: { to: [36, -76], c: "a-give" } }) + A({ x: 318, y: 280, s: 1.08, mood: "laugh", look: -5, d: -1, L: { to: [-36, -76], c: "a-give" } }) +
      at(200, 160, "a-send", gift("#e8879d", "#ffe08a")) + `<g transform="translate(400 0) scale(-1 1)">${at(200, 214, "a-send", gift("#8fb8e0", "#fff3cf"), -1.5)}</g>` + [28, 140, 200, 260, 372].map((x, i) => diya(x, -i * .4)).join("")}</g>`; },

  dec: () => R(0, 0, 400, 300, "#2f2656") + R(0, 130, 400, 100, "#4d3c78") + R(0, 190, 400, 50, "#7a5590") + skyStars(34) + moon(344, 50) +
    firework(78, 74, "#ffb3c1", 0, 1.25) + firework(200, 48, "#ffe08a", -1, .95) + firework(284, 100, "#bda6f5", -2, 1.05) + firework(130, 122, "#9fe0c4", -1.6, .8) +
    building(0, 56, 80, "#3a2f62", "#ffdf96", 240) + building(60, 40, 52, "#443672", "#ffdf96", 240) + building(306, 46, 66, "#443672", "#ffdf96", 240) + building(356, 48, 96, "#3a2f62", "#ffdf96", 240) +
    P("M0 236H400V300H0Z", "#3b3160") + P("M168 236H232L300 300H100Z", "#5a4a86") +
    at(200, 118, "a-pulse", C(0, 0, 34, "#ff9fb326") + C(0, 0, 23, "#ff9fb340") + heart(2, "#ff7f9b")) +
    D({ x: 170, y: 292, s: .98, back: true, walk: true, R: { to: [30, -46], c: "a-none" } }) + A({ x: 230, y: 292, s: .98, back: true, walk: true, d: -.5, L: { to: [-30, -46], c: "a-none" } }) + T(200, 28, "2027", 27, "#ffe9a8"),

  /* Four extra moments, used in the gallery */
  cafeteria: () => room("#e2efe0", "#c3d9bf") + R(28, 26, 92, 70, "#4f6b5c", 5, IK) + T(74, 50, "Today", 19, "#fff") + T(74, 68, "Lunch", 17, "#ffe9a8") + T(74, 86, "+ gossip", 17, "#ffd3da") + R(270, 30, 100, 62, "#cfe6f5", 5, IK) + P("M320 30V92", "none", IK) + P("M200 0V40", "none", IK) + P("M176 58Q178 38 200 38T224 58Z", "#f6c667", IK) +
    D({ x: 126, y: 286, s: 1.12, look: 4, mood: "laugh", L: { to: [-20, -96], c: "a-munch", m: -45, hold: E(0, -7, 5, 7, "#dfe3ea", IK) } }) + A({ x: 274, y: 286, s: 1.12, look: -4, mood: "happy", d: -.9, R: { to: [20, -96], c: "a-munch", m: 45, d: -1, hold: E(0, -7, 5, 7, "#dfe3ea", IK) } }) +
    table(230, "#e0b98c") + [126, 274].map(x => R(x - 42, 219, 84, 11, "#dfe3ea", 4, IK) + E(x - 20, 217, 14, 5, "#f0b53c", IK) + E(x + 16, 217, 17, 5, "#f5deb3", IK)).join("") + R(188, 194, 24, 35, "#8fb8e0", 5, IK) + R(193, 186, 14, 9, "#fff", 2, IK) + steam(108, 206) + at(200, 128, "a-bob", bubble(106, 36, "phir kya hua?", "#fff", -1, 18)),

  street: () => { const row = x => tree(x + 40, 236, 1, "#9ccaa0") + building(x + 86, 90, 118, "#f3b4c0", "#fff", 236) + tree(x + 216, 236, 1.2, "#86b592") + building(x + 268, 100, 92, "#d3c6ee", "#fff", 236);
      return R(0, 0, 400, 300, "#d8ecf7") + C(338, 54, 25, "#ffe08a") + at(90, 48, "a-bob", P("M-34 12C-48 10-42-10-26-8-20-22 6-22 10-10 28-14 38 10 24 12Z", "#fff")) + at(232, 34, "a-bob", P("M-26 9C-36 8-32-8-20-6-15-17 5-17 8-8 21-11 29 8 18 9Z", "#fff"), -1) +
        at(0, 0, "a-slide", row(0) + row(400)) + R(0, 234, 400, 66, "#cdbfb2") + R(0, 234, 400, 8, "#e8ddd0") + at(0, 0, "a-slide", times(14, i => R(i * 66.67, 290, 34, 4, "#fff", 2))) +
        D({ x: 150, y: 284, s: 1.12, walk: true, look: 5, mood: "laugh" }) + A({ x: 254, y: 284, s: 1.12, walk: true, look: 5, d: -.5, mood: "happy" }) + at(204, 96, "a-bob", bubble(88, 36, "aur phir...", "#fff", -1, 21)); },

  nightwalk: () => R(0, 0, 400, 300, "#372d60") + R(0, 150, 400, 90, "#4c3f7a") + skyStars(26) + moon(200, 48) + building(120, 62, 74, "#40356c", "#ffdf96", 240) + building(206, 80, 54, "#463a74", "#ffdf96", 240) + R(0, 238, 400, 62, "#5c4f88") + lamp(52, 250) + lamp(348, 250) +
    D({ x: 152, y: 286, s: 1.1, walk: true, mood: "calm", look: 4 }) + A({ x: 248, y: 286, s: 1.1, walk: true, mood: "happy", look: -4, d: -.5 }) + times(6, i => at(40 + i * 64, 180 + seeded(i) * 60, "a-twinkle", C(0, 0, 2.5, "#ffe9a8"), -i * .5)),

  sky: () => R(0, 0, 400, 300, "#3a3168") + R(0, 120, 400, 110, "#5c4a8c") + R(0, 180, 400, 60, "#94689b") + skyStars(38) + moon(76, 56) + at(330, 44, "a-shoot", P("M0 0 46-23", "none", 'stroke="#fff3cf" stroke-width="3" stroke-linecap="round"') + star(.8, "#fff"), -1) +
    P("M0 224Q200 196 400 224V300H0Z", "#3f5a5c") + D({ x: 158, y: 268, s: 1.1, sit: true, back: true, tilt: 5, d: 0 }) + A({ x: 242, y: 268, s: 1.1, sit: true, back: true, tilt: -5, d: -1, R: { to: [36, -112], c: "a-give" } }) + benchBack(236) + benchSeat(236) + floatHearts(200, 116, 2, 30)
};

const LABELS = { hello: "Deon and Akshuuuu waving hello", cafeteria: "Two friends having lunch in the office cafeteria", street: "Two friends walking down a sunny street", nightwalk: "Two friends on a quiet night walk under streetlights", sky: "Two friends on a bench looking at the night sky",
  jan: "Two friends laughing over aloo paratha and red chutney at a food court", feb: "Two friends working on laptops, then Akshuuuu going home with a suitcase", mar: "Akshuuuu by a rainy window holding a sorry letter", apr: "Two friends gossiping at their office desks", may: "Deon giving Akshuuuu a mug with her name on it, next to a birthday cake", jun: "A scrapbook with one photograph missing", jul: "A birthday cake, then two friends waving goodbye outside an office", aug: "Akshuuuu in a yellow frock waits by the road, a white car arrives and she gets in", hug: "Two friends hugging in the sunshine", sep: "Two friends talking on the phone", oct: "Two friends on a video call on their laptops, playing ludo", nov: "Two friends sending each other Diwali gifts, then sitting on a bench under autumn trees", dec: "Two friends walking towards fireworks under a night sky" };

const sceneSVG = key => `<svg class="scene" viewBox="0 0 400 300" role="img" aria-label="${LABELS[key]}">${SCENES[key]()}</svg>`;

/* ==========================================================
   5. SPARKLES, HEARTS, CONFETTI (one canvas, sleeps when empty)
   ========================================================== */
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = ms => new Promise(done => setTimeout(done, calm ? Math.min(ms, 60) : ms));

const FX = (() => {
  const canvas = $("fx"), ctx = canvas.getContext("2d");
  let bits = [], running = false, last = 0;
  const heartPath = new Path2D("M0 9C-14-1-10-12-4-11-1-11 0-8 0-7 0-8 1-11 4-11 10-12 14-1 0 9Z");
  const starPath = new Path2D("M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z");
  const paperPath = new Path2D("M-4-7H4V7H-4Z");
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = list => list[Math.floor(Math.random() * list.length)];

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", resize); resize();

  function add(bit) {
    if (calm || bits.length > 420) return;
    bits.push({ vx: 0, vy: 0, g: 0, rot: 0, vr: 0, age: 0, life: 1.4, size: 1, ...bit });
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
  }
  function tick(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(b => (b.age += dt) < b.life);
    for (const b of bits) {
      b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1 - b.age / b.life) * 2);
      ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.scale(b.size, b.size);
      ctx.fillStyle = b.color; ctx.fill(b.path);
      ctx.restore();
    }
    if (bits.length) requestAnimationFrame(tick); else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  return {
    hearts(x, y, n = 12) {
      for (let i = 0; i < n; i++) add({ path: heartPath, x, y, vx: rand(-130, 130), vy: rand(-260, -90), g: 90, rot: rand(-.5, .5), vr: rand(-1, 1), size: rand(.7, 1.7), life: rand(1.2, 2.2), color: pick(["#d9506f", "#f08fa5", "#a78fd6", "#ffb3c1"]) });
    },
    confetti(n = 80) {
      for (let i = 0; i < n; i++) add({ path: paperPath, x: rand(0, innerWidth), y: rand(-innerHeight * .4, -10), vx: rand(-30, 30), vy: rand(140, 300), vr: rand(-6, 6), size: rand(.7, 1.2), life: rand(3, 5), color: pick(PARTY) });
    },
    firework(x, y) {
      const color = pick(["#ffb3c1", "#ffe08a", "#cdb9ff", "#9fe0c4"]);
      for (let i = 0; i < 34; i++) { const a = i / 34 * 6.283, v = rand(70, 210); add({ path: i % 4 ? starPath : heartPath, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 70, size: rand(.35, .8), life: rand(1, 1.8), color }); }
    },
    sparkle(x, y) { add({ path: starPath, x: x + rand(-7, 7), y: y + rand(-7, 7), vy: 22, vr: 2, size: rand(.3, .65), life: .75, color: pick(["#f6c667", "#f08fa5", "#a78fd6"]) }); }
  };
})();

/* Cursor trail: one tiny sparkle for every 38px of mouse movement */
if (matchMedia("(pointer: fine)").matches) {
  let lx = 0, ly = 0;
  addEventListener("pointermove", e => {
    if (Math.hypot(e.clientX - lx, e.clientY - ly) < 38) return;
    lx = e.clientX; ly = e.clientY; FX.sparkle(lx, ly);
  }, { passive: true });
}

/* ==========================================================
   6. MUSIC
   A slow music-box "Auld Lang Syne" (traditional, public domain),
   played live by the browser, so there is no audio file to lose.
   ========================================================== */
const Music = (() => {
  const BEAT = 60 / 76;
  /* [note, beats] */
  const tune = "C4 1 F4 1.5 F4 .5 F4 1 A4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 F4 .5 A4 1 C5 1 D5 3 D5 1 C5 1.5 A4 .5 A4 1 F4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 D4 .5 D4 1 C4 1 F4 3 D5 1 C5 1.5 A4 .5 A4 1 F4 1 G4 1.5 F4 .5 G4 1 D5 1 C5 1.5 A4 .5 A4 1 C5 1 D5 3 D5 1 C5 1.5 A4 .5 A4 1 F4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 D4 .5 D4 1 C4 1 F4 3".split(" ");
  const chords = { F: [53, 57, 60], C: [48, 55, 58], B: [46, 53, 58], D: [50, 53, 57] };
  const bars = "FCFBFCBFFCFBFCBF";
  const midi = n => ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 })[n[0]] + 12 * (+n[1] + 1);
  const freq = m => 440 * 2 ** ((m - 69) / 12);

  /* Turn one full loop into a list of { when, note, loudness } */
  const score = [];
  let t = 0;
  for (let i = 0; i < tune.length; i += 2) { score.push({ t, m: midi(tune[i]) + 12, v: .2 }); t += +tune[i + 1]; }
  const LOOP = t + 3;
  [...bars].forEach((c, bar) => [0, 1, 2, 1, 2, 1, 2, 1].forEach((step, k) => score.push({ t: 1 + bar * 4 + k / 2, m: chords[c][step] + (k > 3 ? 12 : 0), v: k ? .045 : .09 })));
  score.sort((a, b) => a.t - b.t);

  let ctx, out, timer, index = 0, loopStart = 0, on = false, volume = .55;

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    out = ctx.createGain(); out.gain.value = 0;
    const echo = ctx.createDelay(1), feed = ctx.createGain(), soft = ctx.createBiquadFilter();
    echo.delayTime.value = .34; feed.gain.value = .32; soft.type = "lowpass"; soft.frequency.value = 3200;
    out.connect(soft); soft.connect(ctx.destination); soft.connect(echo); echo.connect(feed); feed.connect(echo); feed.connect(ctx.destination);
    loopStart = ctx.currentTime + .3;
  }
  function pluck(when, m, v) {
    [[1, v, 2.4], [2, v * .22, 1.2], [4.02, v * .12, .5]].forEach(([mult, gain, len]) => {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.frequency.value = freq(m) * mult;
      g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(gain, when + .008); g.gain.exponentialRampToValueAtTime(.0001, when + len);
      osc.connect(g).connect(out); osc.start(when); osc.stop(when + len + .05);
    });
  }
  /* Look a little ahead and book the next few notes */
  function schedule() {
    for (;;) {
      const n = score[index], when = loopStart + n.t * BEAT;
      if (when > ctx.currentTime + .6) return;
      if (when >= ctx.currentTime) pluck(when, n.m, n.v);
      if (++index === score.length) { index = 0; loopStart += LOOP * BEAT; }
    }
  }
  const fade = () => out && out.gain.setTargetAtTime(on ? volume : 0, ctx.currentTime, .25);
  const api = {
    get on() { return on; },
    async set(next) {
      on = next;
      $("musicBtn").setAttribute("aria-pressed", on);
      $("musicBtn").setAttribute("aria-label", on ? "Mute music" : "Play music");
      try {
        if (!ctx) { if (!on) return; setup(); }
        if (on) { await ctx.resume(); clearInterval(timer); schedule(); timer = setInterval(schedule, 200); fade(); }
        else { fade(); setTimeout(() => { if (!on) { clearInterval(timer); ctx.suspend(); } }, 900); }
      } catch { /* no audio on this device: the story still works */ }
    },
    volume(v) { volume = v; fade(); }
  };
  /* Go quiet when the tab is hidden */
  document.addEventListener("visibilitychange", () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume(); });
  return api;
})();
$("musicBtn").addEventListener("click", () => Music.set(!Music.on));
$("volume").addEventListener("input", e => { Music.volume(e.target.value / 100); if (!Music.on) Music.set(true); });

/* ==========================================================
   7. BUILDING THE PAGE
   ========================================================== */
const seen = new Set();   // months already opened
let current = 0;          // month shown on the progress bar

function buildTimeline() {
  const papers = ["k-polaroid", "k-notebook", "k-kraft", "k-scallop"];
  const tapes = ["#f3b4c0d9", "#ddd3f3e6", "#ffe3a8e6", "#cfe6d3e6"];
  $("timeline").innerHTML = MONTHS.map((m, i) => `
    <li class="reveal">
      <button type="button" class="card ${papers[i % 4]}" data-month="${i}" style="--card:${m.card};--r:${[-2, 1.6, 1.4, -1.8, 2, -1.2][i % 6]}deg;--tr:${i % 2 ? 4 : -4}deg;--tape:${tapes[(i * 3) % 4]}">
        ${i % 4 === 3 ? "" : '<span class="card-tape"></span>'}
        <span class="card-scene">${sceneSVG(m.id)}</span>
        <span class="card-text">
          <span class="card-month">${m.name}</span>
          <span class="card-title">${m.title}</span>
          <span class="card-open">Kholo →</span>
        </span>
      </button>
    </li>`).join("");
  $("timeline").addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (card) openMonth(+card.dataset.month, e);
  });
}

function buildProgress() {
  $("progressDots").innerHTML = MONTHS.map((m, i) => `<li><button type="button" data-month="${i}" aria-label="Open ${m.name}"><span>${m.name[0]}</span></button></li>`).join("");
  $("progressDots").addEventListener("click", e => {
    const dot = e.target.closest("button");
    if (dot) openMonth(+dot.dataset.month, e);
  });
}
function updateProgress(i) {
  current = i;
  $("progressFill").style.setProperty("--p", i / (MONTHS.length - 1));
  document.querySelectorAll("#progressDots button").forEach((dot, k) => {
    dot.classList.toggle("seen", seen.has(k));
    k === i ? dot.setAttribute("aria-current", "step") : dot.removeAttribute("aria-current");
  });
}

function buildJar() {
  $("jarNotes").innerHTML = JAR_NOTES.map((n, i) => `<button type="button" class="note" aria-pressed="false" data-note="${i}" style="--n:${n.color};--r:${[-5, 4, -3, 6, -2, 5][i % 6]}deg">${n.label}</button>`).join("");
  $("jarNotes").addEventListener("click", e => {
    const btn = e.target.closest(".note"); if (!btn) return;
    const note = JAR_NOTES[btn.dataset.note], box = $("jarMessage");
    document.querySelectorAll(".note").forEach(b => b.setAttribute("aria-pressed", b === btn));
    btn.classList.add("read");
    box.style.setProperty("--n", note.color);
    box.innerHTML = `<h3>${note.label}</h3><p>${note.text}</p>`;
    restart(box, "unfold"); restart($("jar"), "shake");
    burstFrom(btn, 10);
  });
}

function buildGallery() {
  $("gallery").innerHTML = GALLERY.map((g, i) => `
    <li><button type="button" class="polaroid" aria-pressed="false" style="--r:${[-3, 2, -1.5, 2.5, -2, 3][i % 6]}deg">
      <span class="polaroid-in">
        <span class="polaroid-front"><span class="pic"></span><span class="pic-caption">${g.caption}</span></span>
        <span class="polaroid-back"><span>${g.back}</span></span>
      </span></button></li>`).join("");
  document.querySelectorAll(".pic").forEach((pic, i) => {
    const g = GALLERY[i], draw = () => { pic.innerHTML = sceneSVG(g.scene); };
    if (!g.photo) return draw();
    const img = new Image();
    img.alt = g.caption;
    img.onerror = draw; // wrong path? show the drawing, never a broken image
    img.src = g.photo;
    pic.append(img);
  });
  $("gallery").addEventListener("click", e => {
    const card = e.target.closest(".polaroid"); if (!card) return;
    const flip = card.getAttribute("aria-pressed") !== "true";
    card.setAttribute("aria-pressed", flip);
    if (flip) burstFrom(card, 8);
  });
}

function buildDecor() {
  const shapes = ["❤", "✦", "♡", "★", "✿"], colors = ["#d9506f", "#a78fd6", "#e8879d", "#d9a14a", "#c98fb5"];
  $("introDrift").innerHTML = Array.from({ length: 22 }, (_, i) => `<span style="left:${seeded(i) * 100}%;font-size:${14 + seeded(i + 5) * 20}px;color:${colors[i % 5]};--dx:${seeded(i + 8) * 120 - 60}px;--dr:${seeded(i + 2) * 240 - 120}deg;animation-duration:${9 + seeded(i + 3) * 9}s;animation-delay:${-seeded(i + 6) * 18}s">${shapes[i % 5]}</span>`).join("");
  $("stars").innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${seeded(i) * 100}%;top:${seeded(i + 70) * 100}%;scale:${.4 + seeded(i + 9) * .8};animation-delay:${-i * .3}s"></i>`).join("");
}

/* Small shared helpers */
function restart(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function burstFrom(el, n) { const b = el.getBoundingClientRect(); FX.hearts(b.left + b.width / 2, b.top + b.height / 2, n); }

/* The stitched thread that runs from card to card */
let threadLength = 0;
function drawThread() {
  const wrap = document.querySelector(".timeline-wrap"), box = wrap.getBoundingClientRect();
  if (!box.width) return;
  const pts = [[box.width / 2, 0]];
  document.querySelectorAll(".timeline li").forEach(li => pts.push([li.offsetLeft + li.offsetWidth / 2, li.offsetTop + $("timeline").offsetTop + li.offsetHeight / 2]));
  pts.push([box.width / 2, box.height - 24]);
  const d = pts.reduce((path, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [px, py] = pts[i - 1], mid = (py + y) / 2;
    return `${path}C${px} ${mid} ${x} ${mid} ${x} ${y}`;
  }, "");
  ["threadBase", "threadLit", "threadReveal"].forEach(id => $(id).setAttribute("d", d));
  threadLength = $("threadReveal").getTotalLength();
  $("threadReveal").style.strokeDasharray = threadLength;
  onScroll();
}
/* On scroll: stitch the thread further and move the progress bar */
let scrollQueued = false;
function onScroll() {
  scrollQueued = false;
  if ($("book").hidden || !threadLength) return;
  const box = document.querySelector(".timeline-wrap").getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * .6 - box.top) / box.height));
  $("threadReveal").style.strokeDashoffset = threadLength * (1 - p);
  const tip = $("threadReveal").getPointAtLength(threadLength * p);
  $("threadHeart").setAttribute("transform", `translate(${tip.x} ${tip.y})`);
  if (!$("reader").hidden) return;
  let best = 0, gap = Infinity;
  document.querySelectorAll(".card").forEach((card, i) => {
    const b = card.getBoundingClientRect(), g = Math.abs(b.top + b.height / 2 - innerHeight / 2);
    if (g < gap) { gap = g; best = i; }
  });
  if (best !== current) updateProgress(best);
}
addEventListener("scroll", () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* Intersection Observers: reveal sections once, pause drawings that are off screen */
function watchScroll() {
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

  const sleeper = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle("asleep", !e.isIntersecting)), { rootMargin: "80px" });
  document.querySelectorAll(".hero-scene, .card-scene, .pic").forEach(el => sleeper.observe(el));
}

/* ==========================================================
   8. OPENING, READING, REPLAYING
   ========================================================== */
let opening = false;
async function openEnvelope() {
  if (opening) return;
  opening = true;
  const env = $("envelope"), intro = $("intro");
  Music.set(true);               // allowed now, because the user has clicked
  $("music").hidden = false;
  intro.classList.add("opening");
  env.classList.add("s1"); burstFrom(env, 18);
  await wait(450);  env.classList.add("s2");   // flap lifts
  await wait(800);  env.classList.add("s3");   // letter slides out
  await wait(1100); env.classList.add("s4");   // letter comes to the front
  await wait(2000);
  $("book").hidden = false;
  scrollTo({ top: 0, behavior: "instant" });
  document.body.classList.remove("locked");
  intro.classList.add("leaving");
  drawThread();
  FX.confetti(50);
  $("heroTitle").focus({ preventScroll: true });
  await wait(900);
  intro.hidden = true;
}

/* Overlays share the same open / close behaviour */
let returnTo = null;
function showOverlay(el, focusOn) {
  if ($("reader").hidden && $("finale").hidden) returnTo = document.activeElement;
  el.hidden = false; el.scrollTop = 0;
  document.body.classList.add("locked");
  /* Behind an open page only the progress bar stays usable */
  [...$("book").children].forEach(child => { child.inert = el === $("finale") || child.id !== "progress"; });
  focusOn.focus({ preventScroll: true });
}
function hideOverlay(el) {
  el.hidden = true;
  document.body.classList.remove("locked");
  [...$("book").children].forEach(child => { child.inert = false; });
}

function openMonth(i, event) {
  const m = MONTHS[i], wasOpen = !$("reader").hidden, forward = i >= current;
  seen.add(i);
  document.querySelectorAll(".card")[i].classList.add("seen");
  $("reader").style.setProperty("--mood", m.mood);
  $("readerScene").innerHTML = sceneSVG(m.id);
  $("readerCaption").textContent = m.caption;
  $("readerMonth").textContent = `${m.name} 2026`;
  $("readerTitle").textContent = m.title;
  /* Words appear one by one, like someone is writing */
  let word = 0;
  $("readerStory").innerHTML = m.story.map(p => `<p>${p.split(" ").map(w => `<span style="--i:${word++}">${w}</span>`).join(" ")}</p>`).join("");
  $("prevBtn").style.visibility = i ? "visible" : "hidden";
  $("nextBtn").textContent = i < 11 ? "Next →" : "One Last Thing...";

  if (wasOpen) { $("reader").scrollTop = 0; $("readerTitle").focus({ preventScroll: true }); }
  else showOverlay($("reader"), $("readerTitle"));
  $("spread").classList.remove("turn-next", "turn-prev");
  restart($("spread"), forward ? "turn-next" : "turn-prev");
  updateProgress(i);

  if (m.hearts) event && event.clientX ? FX.hearts(event.clientX, event.clientY, 14) : burstFrom($("readerScene"), 14);
  if (m.confetti) FX.confetti(60);
}
function closeReader() {
  hideOverlay($("reader"));
  const card = document.querySelectorAll(".card")[current];
  card.scrollIntoView({ block: "center", behavior: "instant" });
  card.focus({ preventScroll: true });
  onScroll();
}
const nextMonth = e => current < 11 ? openMonth(current + 1, e) : openFinale();
const prevMonth = e => { if (current > 0) openMonth(current - 1, e); };

let showTimer, cameFromBook = false;
function openFinale() {
  cameFromBook = !$("reader").hidden;
  document.querySelectorAll(".letter p").forEach(p => p.classList.remove("in"));
  showOverlay($("finale"), $("finaleTitle"));
  $("reader").hidden = true;
  watchLetter();
  clearInterval(showTimer);
  FX.confetti(70);
  /* Fireworks stay near the edges so the words are easy to read */
  const rocket = () => { if (!document.hidden) FX.firework(innerWidth * (Math.random() < .5 ? .04 + Math.random() * .14 : .82 + Math.random() * .14), innerHeight * (.12 + Math.random() * .4)); };
  rocket(); showTimer = setInterval(rocket, 1500);
}
let letterObserver;
function watchLetter() {
  if (letterObserver) letterObserver.disconnect();
  letterObserver = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.transitionDelay = `${.5 + i * .35}s`;
    e.target.classList.add("in"); letterObserver.unobserve(e.target);
  }), { root: $("finale"), threshold: .2 });
  document.querySelectorAll(".letter p").forEach(p => letterObserver.observe(p));
}
function closeFinale() {
  clearInterval(showTimer);
  hideOverlay($("finale"));
  /* After December, carry on to the jar and gallery so they are not missed */
  if (cameFromBook) { $("jar").closest("section").scrollIntoView({ behavior: "instant" }); $("jarTitle").focus({ preventScroll: true }); }
  else (returnTo && returnTo.isConnected ? returnTo : $("lastBtn")).focus({ preventScroll: true });
}

/* Back to a sealed envelope, with everything unread again */
function replay() {
  clearInterval(showTimer);
  hideOverlay($("finale"));
  seen.clear(); updateProgress(0);
  document.querySelectorAll(".card.seen, .note.read").forEach(el => el.classList.remove("seen", "read"));
  document.querySelectorAll(".note, .polaroid").forEach(el => el.setAttribute("aria-pressed", "false"));
  $("book").hidden = true;
  $("intro").hidden = false;
  $("intro").classList.remove("opening", "leaving");
  $("envelope").classList.remove("s1", "s2", "s3", "s4");
  document.body.classList.add("locked");
  scrollTo({ top: 0, behavior: "instant" });
  opening = false;
  $("openBtn").focus();
}

/* Buttons */
$("openBtn").addEventListener("click", openEnvelope);
$("envelope").addEventListener("click", openEnvelope);
$("startBtn").addEventListener("click", e => openMonth(0, e));
$("nextBtn").addEventListener("click", nextMonth);
$("prevBtn").addEventListener("click", prevMonth);
$("readerClose").addEventListener("click", closeReader);
$("lastBtn").addEventListener("click", openFinale);
$("finaleClose").addEventListener("click", closeFinale);
$("replayBtn").addEventListener("click", replay);

/* Keyboard: arrows turn the page, Escape closes */
addEventListener("keydown", e => {
  if (e.key === "Escape") { if (!$("finale").hidden) closeFinale(); else if (!$("reader").hidden) closeReader(); }
  if ($("reader").hidden || e.target.matches("input")) return;
  if (e.key === "ArrowRight" && current < 11) nextMonth();
  if (e.key === "ArrowLeft") prevMonth();
});
/* Phone: swipe sideways to turn the page */
let touch = null;
$("reader").addEventListener("touchstart", e => { touch = e.touches[0]; }, { passive: true });
$("reader").addEventListener("touchend", e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
  touch = null;
  if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
  if (dx > 0) prevMonth(); else if (current < 11) nextMonth();
}, { passive: true });

/* Start */
document.body.classList.add("locked");
document.querySelectorAll("[data-scene]").forEach(el => { el.innerHTML = sceneSVG(el.dataset.scene); });
buildTimeline(); buildProgress(); buildJar(); buildGallery(); buildDecor();
updateProgress(0);
watchScroll();
new ResizeObserver(drawThread).observe($("timeline"));
