function emptyChoice() {
  return {
    family: "",
    regular: "",
    bold: "",
    features: {},
    faces: []
  };
}
const DEFAULT_FONTS = {
  ui: emptyChoice(),
  mono: emptyChoice()
};
const MAX_LENGTH = 256;
const GENERIC_FAMILIES = /* @__PURE__ */ new Set([
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "fantasy",
  "system-ui",
  "math",
  "emoji",
  "fangsong",
  "ui-serif",
  "ui-sans-serif",
  "ui-monospace",
  "ui-rounded"
]);
const QQ_MONO = [
  "Consolas",
  "Monaco",
  '"Andale Mono"',
  '"Ubuntu Mono"'
];
const QQ_STACK = {
  ui: (families) => [
    '"Color Emoji"',
    ...families,
    "system-ui",
    '"PingFang SC"',
    '"PingFangSC-Regular"',
    '"Microsoft YaHei"',
    '"Hiragino Sans GB"',
    '"Heiti SC"',
    '"WenQuanYi Micro Hei"',
    "Arial",
    "Helvetica",
    "sans-serif",
    '"Apple Braille"',
    '"Color Emoji Fix"'
  ],
  mono: (families) => families.length > 0 ? [
    ...families,
    ...QQ_MONO,
    '"PingFang SC"',
    '"Microsoft YaHei"',
    "monospace"
  ] : [...QQ_MONO, "monospace"]
};
const ALIAS = { ui: "CloverNT UI", mono: "CloverNT Mono" };
const CODE = "code, kbd, samp, pre, tt, .CodeMirror";
const MATH = ".katex, math";
const SELECTOR = {
  ui: `:not(${CODE}, ${MATH}, :is(${CODE}, ${MATH}) *)`,
  mono: `:is(${CODE}), :is(${CODE}) *`
};
function isGenericFamily(name) {
  return GENERIC_FAMILIES.has(name.toLowerCase());
}
const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;
function parseFamilies(value) {
  return value.split(",").map((name) => name.trim().replace(/^(["'])(.*)\1$/s, "$2").replaceAll(CONTROL_CHARS, "").trim()).filter(Boolean);
}
function cssString(value) {
  return `"${value.replaceAll(CONTROL_CHARS, "").replaceAll(/["\\]/g, String.raw`\$&`)}"`;
}
function cssFamily(name) {
  return isGenericFamily(name) ? name.toLowerCase() : cssString(name);
}
function fontStack(choice, kind, alias = ALIAS[kind]) {
  const families = parseFamilies(choice.family).map(cssFamily);
  return QQ_STACK[kind](choice.faces.length > 0 ? [
    cssString(alias),
    ...families
  ] : families).join(", ");
}
function fontFaces(choice, alias) {
  return choice.faces.map(({ src, weight, italic }) => `@font-face { font-family: ${cssString(alias)}; src: ${src.map((name) => `local(${cssString(name)})`).join(", ")}; font-weight: ${weight[0]} ${weight[1]}; font-style: ${italic ? "italic" : "normal"}; }`);
}
function declarations(choice, kind, alias) {
  const lines = [`font-family: ${fontStack(choice, kind, alias)} !important;`];
  const features = Object.entries(choice.features).map(([tag, on]) => `${cssString(tag)} ${on ? 1 : 0}`);
  if (features.length > 0) {
    lines.push(`font-feature-settings: ${features.join(", ")} !important;`);
  }
  if (choice.faces.some((face) => face.weight[1] >= 600)) {
    lines.push("font-synthesis-weight: none !important;");
  }
  return lines.join(" ");
}
function fontCss(fonts) {
  const rules = [];
  for (const kind of ["ui", "mono"]) {
    const choice = fonts[kind];
    if (parseFamilies(choice.family).length > 0) {
      rules.push(...fontFaces(choice, ALIAS[kind]), `${SELECTOR[kind]} { ${declarations(choice, kind, ALIAS[kind])} }`);
    }
  }
  return rules.join("\n");
}
function previewCss(choice, kind, selector) {
  const alias = `CloverNT Preview ${kind}`;
  return [
    ...fontFaces(choice, alias),
    `${selector} { ${declarations(choice, kind, alias)} }`
  ].join("\n");
}
const isVariable = (face) => face.axes?.some((axis) => axis.tag === "wght") === true;
function faceOptions(family) {
  return family.faces.filter((face) => !isVariable(face)).map((face) => ({
    key: face.fullName,
    style: face.style,
    weight: face.weight,
    italic: face.italic,
    src: [face.fullName, face.postscriptName].filter(Boolean),
    features: face.features
  }));
}
function isVariableFamily(family) {
  return family.faces.length > 0 && family.faces.every(isVariable);
}
function familyFeatures(family, regularKey) {
  const options = faceOptions(family);
  const regular = options.find((option) => option.key === regularKey) ?? autoRegular(options);
  return regular?.features ?? family.faces.find((face) => !face.italic)?.features ?? family.faces[0]?.features ?? [];
}
const REGULAR_STYLES = [
  "regular",
  "normal",
  "book",
  "roman",
  "text"
];
const BOLD_STYLES = [
  "bold",
  "semibold",
  "demibold",
  "semi bold",
  "demi bold"
];
function byStyle(options, styles) {
  for (const style of styles) {
    const match = options.find((option) => option.style.toLowerCase() === style);
    if (match) {
      return match;
    }
  }
  return void 0;
}
function closest(options, weight) {
  let best;
  for (const option of options) {
    if (!best || Math.abs(option.weight - weight) < Math.abs(best.weight - weight)) {
      best = option;
    }
  }
  return best;
}
function autoRegular(options) {
  const upright = options.filter((option) => !option.italic);
  return byStyle(upright, REGULAR_STYLES) ?? closest(upright, 400);
}
function autoBold(options, regular) {
  const heavier = options.filter((option) => !option.italic && option.weight > regular.weight);
  return byStyle(heavier, BOLD_STYLES) ?? closest(heavier.filter((option) => option.weight >= regular.weight + 150), regular.weight + 300);
}
function italicOf(options, upright) {
  const italics = options.filter((option) => option.italic);
  const named = upright.style.toLowerCase() === "regular" ? "italic" : `${upright.style} italic`.toLowerCase();
  return italics.find((option) => option.style.toLowerCase() === named) ?? italics.find((option) => option.weight === upright.weight);
}
function resolveFaces(options, regularKey, boldKey) {
  const regular = options.find((option) => option.key === regularKey) ?? autoRegular(options);
  if (!regular) {
    return [];
  }
  const bold = options.find((option) => option.key === boldKey) ?? autoBold(options, regular);
  const medium = options.find((option) => !option.italic && option.style.toLowerCase() === "medium" && option.weight > regular.weight && (!bold || option.weight < bold.weight));
  const tiers = [
    [
      regular,
      [
        1,
        medium ? 449 : 549
      ]
    ]
  ];
  if (medium) {
    tiers.push([
      medium,
      [450, 549]
    ]);
  }
  if (bold) {
    tiers.push([
      bold,
      [550, 1e3]
    ]);
  }
  return tiers.flatMap(([face, weight]) => {
    const italic = italicOf(options, face);
    return [
      { src: face.src, weight, italic: false },
      ...italic ? [
        { src: italic.src, weight, italic: true }
      ] : []
    ];
  });
}
function findFamily(families, typed) {
  const [first] = parseFamilies(typed);
  if (!first) {
    return void 0;
  }
  const name = first.toLowerCase();
  return families.find((family) => family.name.toLowerCase() === name || family.aliases.some((alias) => alias.toLowerCase() === name));
}
const FEATURE_TAG = /^[a-z0-9 ]{4}$/i;
const MAX_FEATURES = 64;
const MAX_FACES = 12;
function text(field) {
  return typeof field === "string" ? field.trim().slice(0, MAX_LENGTH) : "";
}
function normalizeChoice(value) {
  if (typeof value === "string") {
    return {
      ...emptyChoice(),
      family: value.trim().slice(0, MAX_LENGTH)
    };
  }
  const record = typeof value === "object" && value !== null ? value : {};
  const features = Object.fromEntries(
    Object.entries(typeof record.features === "object" && record.features !== null ? record.features : {}).filter(([tag, on]) => FEATURE_TAG.test(tag) && typeof on === "boolean").slice(0, MAX_FEATURES)
  );
  const faces = (Array.isArray(record.faces) ? record.faces : []).slice(0, MAX_FACES).flatMap((face) => {
    const {
      src,
      weight,
      italic
    } = typeof face === "object" && face !== null ? face : {};
    const names = Array.isArray(src) ? src.filter((name) => typeof name === "string" && name.length > 0).map(text) : [];
    const range = Array.isArray(weight) && weight.length === 2 && weight.every((w) => typeof w === "number" && Number.isFinite(w) && w >= 1 && w <= 1e3) ? [
      Math.round(weight[0]),
      Math.round(weight[1])
    ] : void 0;
    return names.length > 0 && range && range[0] <= range[1] ? [
      {
        src: names.slice(0, 2),
        weight: range,
        italic: italic === true
      }
    ] : [];
  });
  return {
    family: text(record.family),
    regular: text(record.regular),
    bold: text(record.bold),
    features,
    faces
  };
}
function choiceOf({ family, regular, bold, features }) {
  return {
    family,
    regular,
    bold,
    features: { ...features }
  };
}
function normalizeFonts(value) {
  const record = typeof value === "object" && value !== null ? value : {};
  return {
    ui: normalizeChoice(record.ui),
    mono: normalizeChoice(record.mono)
  };
}
export {
  DEFAULT_FONTS,
  autoBold,
  autoRegular,
  choiceOf,
  cssFamily,
  emptyChoice,
  faceOptions,
  familyFeatures,
  findFamily,
  fontCss,
  fontStack,
  isGenericFamily,
  isVariableFamily,
  normalizeChoice,
  normalizeFonts,
  parseFamilies,
  previewCss,
  resolveFaces
};
