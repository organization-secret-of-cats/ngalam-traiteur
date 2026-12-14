import type { Locale } from "../i18n/config";

export type DishCategory = "starters" | "mains" | "desserts";

export interface Dish {
  id: number;
  // Empty strings mean the photo has no caption yet; a generic alt text is used.
  name: Record<Locale, string>;
  category: DishCategory;
  image: string; // file name in /public/photos/1
}

export const dishCategories: DishCategory[] = ["starters", "mains", "desserts"];

const noName = { fr: "", en: "" };

export const dishes: Dish[] = [
  { id: 1, category: "starters", image: "NGALAM-TRAITEUR-IMG-20230717-WA0056-jpg.jpg", name: { fr: "Variété de mezzés libanais", en: "Lebanese mezze selection" } },
  { id: 2, category: "starters", image: "NGALAM-TRAITEUR-20230805-220219-jpg.jpg", name: { fr: "Assortiment de mezzés libanais", en: "Assorted Lebanese mezze" } },
  { id: 3, category: "starters", image: "NGALAM-TRAITEUR-20230805-202716-jpg.jpg", name: { fr: "Saumon avocat", en: "Salmon & avocado" } },
  { id: 4, category: "starters", image: "NGALAM-TRAITEUR-20230902-201013-jpg.jpg", name: { fr: "Ballotine de poulet farcie aux champignons", en: "Chicken ballotine stuffed with mushrooms" } },
  { id: 5, category: "starters", image: "NGALAM-TRAITEUR-20230805-222818-jpg.jpg", name: { fr: "Variété de mezzés libanais", en: "Lebanese mezze selection" } },
  { id: 27, category: "starters", image: "20220608_182022.jpg", name: { fr: "Assortiment de verrines", en: "Assorted verrines" } },

  { id: 6, category: "mains", image: "NGALAM-TRAITEUR-20230617-150518-2-jpg.jpg", name: { fr: "Effiloché de bœuf", en: "Pulled beef" } },
  { id: 7, category: "mains", image: "NGALAM-TRAITEUR-20230610-212320-jpg.jpg", name: { fr: "Pavé de saumon", en: "Salmon fillet" } },
  { id: 8, category: "mains", image: "NGALAM-TRAITEUR-20230902-201013-jpg.jpg", name: { fr: "Suprême de poulet", en: "Chicken supreme" } },
  { id: 9, category: "mains", image: "NGALAM-TRAITEUR-IMG-20230714-WA0021-jpg.jpg", name: { fr: "Cuisse de canard confite", en: "Duck leg confit" } },
  { id: 10, category: "mains", image: "NGALAM-TRAITEUR-IMG-20230717-WA0055-jpg.jpg", name: { fr: "Souris d'agneau", en: "Slow-cooked lamb shank" } },
  { id: 11, category: "mains", image: "NGALAM-TRAITEUR-20230902-190002-jpg.jpg", name: { fr: "Bœuf bourguignon et ses légumes de saison", en: "Beef bourguignon with seasonal vegetables" } },
  { id: 13, category: "mains", image: "NGALAM-TRAITEUR-20230902-201013-jpg.jpg", name: { fr: "Poulet coco curry", en: "Coconut curry chicken" } },
  { id: 15, category: "mains", image: "NGALAM-TRAITEUR-IMG-20230714-WA0035-jpg.jpg", name: noName },
  { id: 16, category: "mains", image: "NGALAM-TRAITEUR-20230805-224051-jpg.jpg", name: noName },
  { id: 17, category: "mains", image: "NGALAM-TRAITEUR-20230805-223639-jpg.jpg", name: noName },
  { id: 18, category: "mains", image: "NGALAM-TRAITEUR-20230902-190002-jpg.jpg", name: noName },
  { id: 19, category: "mains", image: "NGALAM-TRAITEUR-IMG-20230717-WA0065-jpg.jpg", name: noName },
  { id: 20, category: "mains", image: "NGALAM-TRAITEUR-IMG-20230717-WA0067-jpg.jpg", name: noName },

  { id: 21, category: "desserts", image: "NGALAM-TRAITEUR-20230902-223023-jpg.jpg", name: { fr: "Macarons", en: "Macarons" } },
  { id: 22, category: "desserts", image: "NGALAM-TRAITEUR-20230903-003425-jpg.jpg", name: { fr: "Plateau de fruits royal", en: "Royal fruit platter" } },
  { id: 23, category: "desserts", image: "20220910_223659.jpg", name: { fr: "Tarte aux amandes", en: "Almond tart" } },
  { id: 26, category: "desserts", image: "20230102_001236.jpg", name: { fr: "Gâteau royal", en: "Royal cake" } },
  { id: 25, category: "desserts", image: "20221029_224921.jpg", name: { fr: "Brownie", en: "Brownie" } },
  { id: 28, category: "desserts", image: "20230603_170736.jpg", name: { fr: "Tartelettes aux amandes et panna cotta caramel", en: "Almond tartlets with caramel panna cotta" } },
];
