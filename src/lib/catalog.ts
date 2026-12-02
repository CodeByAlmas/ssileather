export interface BeltItem {
  code: string;
  name: string;
  image: string;
  categorySlug: string;
  categoryTitle: string;
  leatherSpec: string;
  widthSpec: string;
  finishSpec: string;
}

export interface BeltCategory {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  codePrefix: string;
  startNum: number;
  endNum: number;
  folder: string;
  tagline: string;
  description: string;
  defaultLeather: string;
  defaultWidth: string;
  defaultFinish: string;
  highlights: string[];
}

export const BELT_CATEGORIES: BeltCategory[] = [
  {
    slug: "tailored-formals",
    number: "01",
    title: "Tailored & Formals",
    shortTitle: "Tailored & Formals",
    codePrefix: "SS-FB",
    startNum: 102,
    endNum: 119,
    folder: "/products/tailored-formals",
    tagline: "Structured dress profiles, clean edge burnishing & executive buckles.",
    description:
      "Precision-cut formal leather belts engineered for dress trousers, suiting programmes, and corporate retail collections. Crafted with uniform hide thickness, neat feather-edge skiving, and nickel-free solid brass or zinc-alloy buckles.",
    defaultLeather: "Full-Grain & Box Calf Finish Genuine Leather",
    defaultWidth: "30mm – 35mm",
    defaultFinish: "Multi-coat burnished edge & satin nickel / brushed brass buckle",
    highlights: [
      "18 export-ready formal styles (SS-FB-102 to SS-FB-119)",
      "EU REACH-compliant hides & EN 1811 nickel-free hardware",
      "Custom brand logo debossing on strap tail & keeper loop",
    ],
  },
  {
    slug: "everyday-casuals",
    number: "02",
    title: "Everyday Casuals",
    shortTitle: "Everyday Casuals",
    codePrefix: "SS-CB",
    startNum: 102,
    endNum: 138,
    folder: "/products/everyday-casuals",
    tagline: "Supple tumbled hides, heavy-duty harness straps & everyday durability.",
    description:
      "Versatile casual leather belts built for denim, chinos, and daily wear. Featuring rich drum-dyed finishes, contrast saddle stitching, antique roller buckles, and rugged full-grain strap builds that age with character.",
    defaultLeather: "Drum-Dyed Full-Grain & Oil-Pull Buff Leather",
    defaultWidth: "35mm – 40mm",
    defaultFinish: "Hand-rubbed patina & antique brass / matte gunmetal hardware",
    highlights: [
      "37 casual & harness belt silhouettes (SS-CB-102 to SS-CB-138)",
      "3.4mm–4.0mm calibrated strap thickness for long-wear strength",
      "Available in trial runs (500 MOQ) & bulk export orders (1,000 MOQ)",
    ],
  },
  {
    slug: "womens-ladies",
    number: "03",
    title: "Women's & Ladies",
    shortTitle: "Women's & Ladies",
    codePrefix: "SS-LB",
    startNum: 102,
    endNum: 120,
    folder: "/products/womens-ladies",
    tagline: "Refined waist silhouettes, slim dress profiles & statement hardware.",
    description:
      "Curated women's belts spanning slim waist dress belts, sculpted fashion contours, and soft-touch Nappa linings. Developed each season with custom gold, light-champagne, and brushed metallic buckle finishes.",
    defaultLeather: "Soft-Touch Full-Grain & Smooth Nappa Lined Leather",
    defaultWidth: "20mm – 35mm",
    defaultFinish: "Fine-turned edges & polished light-gold / silver hardware",
    highlights: [
      "19 women's & ladies belt styles (SS-LB-102 to SS-LB-120)",
      "Custom seasonal Pantone dyeing & embossed textures",
      "1–2 week rapid sample turnaround from our Kanpur studio",
    ],
  },
  {
    slug: "artisan-fashion",
    number: "04",
    title: "Artisan & Fashion",
    shortTitle: "Artisan & Fashion",
    codePrefix: "SS-FNB",
    startNum: 102,
    endNum: 120,
    folder: "/products/artisan-fashion",
    tagline: "Hand-woven polo threads, embossed textures & statement fashion builds.",
    description:
      "Statement fashion belts showcasing Kanpur artisan handwork—including vibrant waxed-thread Argentine polo embroidery, hand-braided straps, western tooling, and reversible rotating-buckle constructions.",
    defaultLeather: "Vegetable-Tanned & Hand-Burnished Bridle Leather",
    defaultWidth: "32mm – 40mm",
    defaultFinish: "Hand-loomed threadwork, debossed motifs & solid brass fittings",
    highlights: [
      "19 artisan & fashion belt designs (SS-FNB-102 to SS-FNB-120)",
      "Bespoke thread colourways & private-label packaging options",
      "100% piece-by-piece QC inspection prior to FOB / CIF dispatch",
    ],
  },
];

export function getCategoryBySlug(slug: string): BeltCategory | undefined {
  return BELT_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getItemsForCategory(category: BeltCategory): BeltItem[] {
  const items: BeltItem[] = [];
  for (let num = category.startNum; num <= category.endNum; num++) {
    const code = `${category.codePrefix}-${num}`;
    items.push({
      code,
      name: `${category.shortTitle} — ${code}`,
      image: `${category.folder}/${code}.png`,
      categorySlug: category.slug,
      categoryTitle: category.title,
      leatherSpec: category.defaultLeather,
      widthSpec: category.defaultWidth,
      finishSpec: category.defaultFinish,
    });
  }
  return items;
}