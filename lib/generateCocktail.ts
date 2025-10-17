export type WeatherType = "napos" | "esős" | "szeles" | "havas" | "borús" | "viharos";
export type Intensity = 0 | 1 | 2 | 3 | 4;

type Spec = {
  base: string;
  mixers: string[];
  garnish: string[];
  glass: string;
  tagline: string[];
};

const WEATHER_LIBRARY: Record<WeatherType, Spec> = {
  napos: {
    base: "fehér rum",
    mixers: ["ananászlé", "lime-lé", "kókuszvíz", "narancs bitter"],
    garnish: ["ananászlevél", "limekarika", "pirított kókusz"],
    glass: "highball",
    tagline: ["napfényes, frissítő", "világos és gyümölcsös", "tengerparti hangulat"]
  },
  esős: {
    base: "gin",
    mixers: ["tonik", "uborka szirup", "citrom-lé", "zsálya"],
    garnish: ["uborkaszalag", "zsálya ág"],
    glass: "hurricane",
    tagline: ["hűvösen aromás", "ködös-friss", "zöldfűszeres lecsengés"]
  },
  szeles: {
    base: "reposádo tequila",
    mixers: ["grapefruit-lé", "agávé szirup", "sóoldat"],
    garnish: ["grapefruit héj", "sóperem"],
    glass: "old fashioned",
    tagline: ["citrusosan csípős", "élénk és sós", "szellős, pengeéles"]
  },
  havas: {
    base: "vodka",
    mixers: ["fehércsoki likőr", "tejszín", "menta tinktúra"],
    garnish: ["reszelt csoki", "mentalevél"],
    glass: "coupe",
    tagline: ["krémes téli", "havas desszert", "jeges, tiszta"]
  },
  borús: {
    base: "bourbon",
    mixers: ["fekete tea szirup", "citrom-lé", "angostura"],
    garnish: ["citromhéj", "szegfűszeg"],
    glass: "rocks",
    tagline: ["komótos, teás", "melankolikus-meleg", "mély, fás jegyek"]
  },
  viharos: {
    base: "fekete rum",
    mixers: ["gyömbér sör", "lime-lé", "demerara szirup"],
    garnish: ["kristálygyömbér", "lime cikk"],
    glass: "tiki",
    tagline: ["vadság a pohárban", "fűszeres hullám", "mély és viharos"]
  }
};

const INTENSITY_ABV: Record<Intensity, string> = {
  0: "nagyon könnyű",
  1: "könnyű",
  2: "közepes",
  3: "határozott",
  4: "erős"
};

function pick<T>(arr: T[], seed: number) {
  return arr[seed % arr.length];
}

function titleCase(s: string) {
  return s.replace(/(^|\s)\S/g, c => c.toUpperCase());
}

/** Determinisztikus generálás időjárás + intenzitás + opcionális előtag alapján */
export function generateCocktail(weather: WeatherType, intensity: Intensity, nameHint?: string) {
  const spec = WEATHER_LIBRARY[weather];
  const seed = (weather.length * 17 + intensity * 13 + (nameHint?.length ?? 0) * 7) % 997;

  const base = spec.base;
  const glass = spec.glass;
  const garnish = pick(spec.garnish, seed);
  const mixer1 = pick(spec.mixers, seed + 1);
  const mixer2 = pick(spec.mixers.filter(m => m !== mixer1), seed + 2);
  const bitterOrBoost = pick(
    ["narancs bitter", "angostura", "bergamott tinktúra", "abszint permet", "cédrus sóoldat"],
    seed + 3
  );

  const nameCore = {
    napos: "Fény",
    esős: "Csepp",
    szeles: "Fuvallat",
    havas: "Hópihés",
    borús: "Ködfátyol",
    viharos: "Viharláng"
  }[weather];

  const prefix = nameHint?.trim() ? `${titleCase(nameHint.trim())} ` : "";
  const intensityLabel = INTENSITY_ABV[intensity];

  const ingredients = [
    `${[0,1].includes(intensity) ? "40" : [2,3].includes(intensity) ? "50" : "60"} ml ${base}`,
    `${[0,1].includes(intensity) ? "80" : [2].includes(intensity) ? "60" : "40"} ml ${mixer1}`,
    `20 ml ${mixer2}`,
    intensity >= 3 ? `2 csepp ${bitterOrBoost}` : `1 csepp ${bitterOrBoost}`
  ];

  const instructions = [
    "Tölts meg egy shakert jéggel.",
    `Öntsd bele az összetevőket: ${base}, ${mixer1}, ${mixer2}${intensity >= 3 ? ", bitter" : ""}.`,
    "Rázd erőteljesen 10–12 másodpercig.",
    `Szűrd a kiválasztott pohárba (${glass}).`,
    `Díszítsd: ${garnish}. Élvezd felelősséggel!`
  ];

  return {
    name: `${prefix}${nameCore} ${weather === "napos" ? "Spritz" : weather === "viharos" ? "Storm" : "Blend"}`,
    tagline: `${pick(spec.tagline, seed)} • ${intensityLabel} lecsengés`,
    base,
    glass,
    garnish,
    intensity,
    ingredients,
    instructions
  };
}
