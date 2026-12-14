import type { Locale } from "../i18n/config";

// Local SEO landing pages: one per key town and one per key service.
// Each page has its own unique text in both languages (no duplicated copy),
// its own URL, title, description, FAQ and structured data.

export interface LandingContent {
  title: string; // <title>, ~60 characters
  description: string; // meta description, ~155 characters
  navLabel: string; // short label for internal links
  eyebrow: string;
  h1: string;
  intro: string;
  bodyTitle: string;
  body: string[];
  highlights: { title: string; text: string }[];
  faq: { q: string; a: string }[];
}

export interface Landing {
  id: string;
  kind: "city" | "service";
  slug: Record<Locale, string>;
  image: string; // file in /public/photos/1
  // City pages: the town served. Service pages: the service type for schema.org.
  city?: { name: string; postalCode: string; department: string };
  serviceType?: string;
  content: Record<Locale, LandingContent>;
}

export const landings: Landing[] = [
  // ─── Towns ────────────────────────────────────────────────────────────────
  {
    id: "versailles",
    kind: "city",
    slug: { fr: "traiteur-versailles", en: "caterer-versailles" },
    image: "NGALAM-TRAITEUR-20230805-220219-jpg.jpg",
    city: { name: "Versailles", postalCode: "78000", department: "Yvelines" },
    content: {
      fr: {
        title: "Traiteur à Versailles (78000) – Mariages & réceptions | Ngalam Traiteur",
        description:
          "Traiteur à Versailles : mariages, buffets, cocktails et repas d'entreprise. Basés à Bailly, à quelques minutes de Versailles, nous composons des menus sur mesure.",
        navLabel: "Traiteur Versailles",
        eyebrow: "Versailles · 78000",
        h1: "Traiteur à Versailles",
        intro:
          "Mariage, anniversaire, réception de famille ou événement d'entreprise à Versailles : Ngalam Traiteur prépare des menus généreux et raffinés, livrés et servis chez vous ou dans votre salle de réception.",
        bodyTitle: "Un traiteur voisin, à quelques minutes de Versailles",
        body: [
          "Installés à Bailly, à la lisière de la plaine de Versailles, nous intervenons dans tous les quartiers de Versailles : Notre-Dame, Saint-Louis, Montreuil, Porchefontaine, Chantiers, Clagny-Glatigny ou Jussieu. La proximité nous permet de livrer des plats préparés le jour même et d'arriver tôt pour l'installation.",
          "Depuis 2004, nous accompagnons les familles et les entreprises avec une cuisine qui mêle classiques français, saveurs méditerranéennes et desserts soignés. Chaque menu est composé avec vous selon le nombre d'invités, le lieu et votre budget.",
        ],
        highlights: [
          { title: "Proximité", text: "Basés à Bailly, nous sommes à quelques minutes de Versailles pour la livraison et l'installation." },
          { title: "Menus sur mesure", text: "Cocktail, buffet ou repas servi : la formule s'adapte à votre réception." },
          { title: "Depuis 2004", text: "Plus de 20 ans d'expérience au service des événements de nos clients." },
        ],
        faq: [
          {
            q: "Livrez-vous à Versailles ?",
            a: "Oui. Nous livrons et pouvons assurer le service dans tout Versailles (78000), à domicile, dans une salle de réception ou dans vos locaux professionnels.",
          },
          {
            q: "Quand réserver un traiteur pour un événement à Versailles ?",
            a: "Le plus tôt possible, surtout pour un mariage ou une date au printemps et en été. Envoyez-nous la date et le nombre d'invités : nous vous confirmons rapidement nos disponibilités.",
          },
        ],
      },
      en: {
        title: "Caterer in Versailles (78000) – Weddings & receptions | Ngalam Traiteur",
        description:
          "Caterer in Versailles: weddings, buffets, cocktail parties and corporate meals. Based in Bailly, minutes from Versailles, we create tailor-made menus. Quotes on request.",
        navLabel: "Caterer Versailles",
        eyebrow: "Versailles · 78000",
        h1: "Caterer in Versailles",
        intro:
          "Wedding, birthday, family gathering or corporate event in Versailles: Ngalam Traiteur prepares generous, refined menus, delivered and served at your home or reception venue.",
        bodyTitle: "A local caterer, just minutes from Versailles",
        body: [
          "Based in Bailly, on the edge of the Versailles plain, we cater in every district of Versailles: Notre-Dame, Saint-Louis, Montreuil, Porchefontaine, Chantiers, Clagny-Glatigny and Jussieu. Being close means we can deliver food prepared the same day and arrive early to set up.",
          "Since 2004 we have been cooking for families and companies, blending French classics, Mediterranean flavours and carefully made desserts. Every menu is designed with you around your guests, venue and budget.",
        ],
        highlights: [
          { title: "Close by", text: "Based in Bailly, we are minutes from Versailles for delivery and set-up." },
          { title: "Tailor-made menus", text: "Cocktail, buffet or served meal: the format fits your reception." },
          { title: "Since 2004", text: "Over 20 years of experience catering our clients' events." },
        ],
        faq: [
          {
            q: "Do you deliver to Versailles?",
            a: "Yes. We deliver and can provide on-site service anywhere in Versailles (78000): private homes, reception venues or offices.",
          },
          {
            q: "How early should I book a caterer for an event in Versailles?",
            a: "As early as possible, especially for a wedding or a spring or summer date. Send us the date and number of guests and we will quickly confirm our availability.",
          },
        ],
      },
    },
  },
  {
    id: "paris",
    kind: "city",
    slug: { fr: "traiteur-paris", en: "caterer-paris" },
    image: "NGALAM-TRAITEUR-20230805-222818-jpg.jpg",
    city: { name: "Paris", postalCode: "75000", department: "Paris" },
    content: {
      fr: {
        title: "Traiteur à Paris – Mariages, buffets & événements | Ngalam Traiteur",
        description:
          "Traiteur pour vos mariages, buffets, cocktails et événements d'entreprise à Paris. Livraison et service dans tous les arrondissements. Menus sur mesure, devis sur demande.",
        navLabel: "Traiteur Paris",
        eyebrow: "Paris · 75",
        h1: "Traiteur à Paris",
        intro:
          "Réception privée, mariage, cocktail dînatoire ou séminaire à Paris : nous préparons vos menus dans notre cuisine de Bailly et les livrons dans la capitale, avec ou sans service sur place.",
        bodyTitle: "De l'Ouest parisien jusqu'au cœur de Paris",
        body: [
          "Notre cuisine est installée à Bailly, à l'ouest de Paris. Nous livrons et intervenons dans les 20 arrondissements, de l'Ouest parisien (15e, 16e, 17e) jusqu'au centre et à l'est de la capitale, pour les particuliers comme pour les entreprises.",
          "Buffets colorés, pièces cocktail, plats mijotés, desserts et pièces montées : nous composons avec vous un menu adapté à votre lieu, qu'il s'agisse d'un appartement, d'une salle louée, d'un restaurant privatisé ou de vos bureaux.",
        ],
        highlights: [
          { title: "Tout Paris", text: "Livraison et service dans les 20 arrondissements." },
          { title: "Particuliers & entreprises", text: "Mariages, anniversaires, cocktails, séminaires et repas d'équipe." },
          { title: "Sur mesure", text: "Un menu et un devis construits selon vos invités et votre budget." },
        ],
        faq: [
          {
            q: "Intervenez-vous dans tout Paris ?",
            a: "Oui, nous livrons et assurons le service dans les 20 arrondissements de Paris, ainsi que dans toute l'Île-de-France.",
          },
          {
            q: "Pouvez-vous organiser un cocktail d'entreprise à Paris ?",
            a: "Oui. Nous préparons des cocktails et buffets pour les séminaires, lancements et repas d'équipe, livrés dans vos locaux ou dans le lieu de votre choix.",
          },
        ],
      },
      en: {
        title: "Caterer in Paris – Weddings, buffets & events | Ngalam Traiteur",
        description:
          "Catering for weddings, buffets, cocktail parties and corporate events in Paris. Delivery and service in every arrondissement. Tailor-made menus, quotes on request.",
        navLabel: "Caterer Paris",
        eyebrow: "Paris · 75",
        h1: "Caterer in Paris",
        intro:
          "Private party, wedding, cocktail reception or seminar in Paris: we prepare your menu in our kitchen in Bailly and deliver it to the capital, with or without on-site service.",
        bodyTitle: "From west Paris to the heart of the city",
        body: [
          "Our kitchen is in Bailly, just west of Paris. We deliver and cater in all 20 arrondissements, from west Paris (15th, 16th, 17th) to the centre and east of the city, for private clients and companies alike.",
          "Colourful buffets, cocktail bites, slow-cooked dishes, desserts and wedding cakes: we design a menu that suits your venue, whether it's an apartment, a rented hall, a privatised restaurant or your offices.",
        ],
        highlights: [
          { title: "All of Paris", text: "Delivery and service in all 20 arrondissements." },
          { title: "Private & corporate", text: "Weddings, birthdays, cocktail parties, seminars and team meals." },
          { title: "Tailor-made", text: "A menu and quote built around your guests and budget." },
        ],
        faq: [
          {
            q: "Do you cater anywhere in Paris?",
            a: "Yes, we deliver and provide service in all 20 arrondissements of Paris, and throughout the Île-de-France.",
          },
          {
            q: "Can you cater a corporate cocktail party in Paris?",
            a: "Yes. We prepare cocktail receptions and buffets for seminars, launches and team meals, delivered to your offices or any venue you choose.",
          },
        ],
      },
    },
  },
  {
    id: "saint-germain-en-laye",
    kind: "city",
    slug: { fr: "traiteur-saint-germain-en-laye", en: "caterer-saint-germain-en-laye" },
    image: "NGALAM-TRAITEUR-IMG-20230717-WA0056-jpg.jpg",
    city: { name: "Saint-Germain-en-Laye", postalCode: "78100", department: "Yvelines" },
    content: {
      fr: {
        title: "Traiteur à Saint-Germain-en-Laye (78100) | Ngalam Traiteur",
        description:
          "Traiteur à Saint-Germain-en-Laye pour mariages, fêtes de famille, buffets et événements d'entreprise. Menus sur mesure, livraison et service. Devis sur demande.",
        navLabel: "Traiteur Saint-Germain-en-Laye",
        eyebrow: "Saint-Germain-en-Laye · 78100",
        h1: "Traiteur à Saint-Germain-en-Laye",
        intro:
          "Pour un mariage, une communion, un anniversaire ou une réception d'entreprise à Saint-Germain-en-Laye, Ngalam Traiteur compose un menu sur mesure, préparé avec des ingrédients de qualité.",
        bodyTitle: "Votre traiteur de l'autre côté de la forêt de Marly",
        body: [
          "Saint-Germain-en-Laye se trouve à quelques kilomètres de notre cuisine de Bailly, de l'autre côté de la forêt de Marly. Nous y livrons nos buffets et nos plats, et pouvons assurer le service lors de votre réception, à domicile ou en salle.",
          "Nous intervenons aussi dans les communes voisines comme Marly-le-Roi, L'Étang-la-Ville, Louveciennes ou Bougival, pour tous types d'événements privés et professionnels.",
        ],
        highlights: [
          { title: "À deux pas", text: "Notre cuisine de Bailly est à quelques minutes de Saint-Germain-en-Laye." },
          { title: "Toutes réceptions", text: "Mariages, fêtes de famille, cocktails et événements professionnels." },
          { title: "Préparé avec soin", text: "Des plats et desserts préparés pour chaque événement." },
        ],
        faq: [
          {
            q: "Livrez-vous à Saint-Germain-en-Laye ?",
            a: "Oui, nous livrons à Saint-Germain-en-Laye (78100) et dans les communes alentour, avec ou sans service sur place.",
          },
          {
            q: "Proposez-vous des buffets pour les fêtes de famille ?",
            a: "Oui : buffets salés et sucrés, pièces cocktail, plats chauds et desserts, adaptés au nombre de convives.",
          },
        ],
      },
      en: {
        title: "Caterer in Saint-Germain-en-Laye (78100) | Ngalam Traiteur",
        description:
          "Caterer in Saint-Germain-en-Laye for weddings, family celebrations, buffets and corporate events. Tailor-made menus, delivery and service. Quotes on request.",
        navLabel: "Caterer Saint-Germain-en-Laye",
        eyebrow: "Saint-Germain-en-Laye · 78100",
        h1: "Caterer in Saint-Germain-en-Laye",
        intro:
          "For a wedding, communion, birthday or corporate reception in Saint-Germain-en-Laye, Ngalam Traiteur creates a tailor-made menu prepared with quality ingredients.",
        bodyTitle: "Your caterer just across the Marly forest",
        body: [
          "Saint-Germain-en-Laye is a few kilometres from our kitchen in Bailly, just across the Marly forest. We deliver our buffets and dishes there and can provide service at your reception, at home or in a venue.",
          "We also cater in neighbouring towns such as Marly-le-Roi, L'Étang-la-Ville, Louveciennes and Bougival, for all kinds of private and corporate events.",
        ],
        highlights: [
          { title: "Close by", text: "Our kitchen in Bailly is minutes from Saint-Germain-en-Laye." },
          { title: "Every occasion", text: "Weddings, family celebrations, cocktail parties and corporate events." },
          { title: "Made with care", text: "Dishes and desserts prepared for each event." },
        ],
        faq: [
          {
            q: "Do you deliver to Saint-Germain-en-Laye?",
            a: "Yes, we deliver to Saint-Germain-en-Laye (78100) and the surrounding towns, with or without on-site service.",
          },
          {
            q: "Do you offer buffets for family celebrations?",
            a: "Yes: sweet and savoury buffets, cocktail bites, hot dishes and desserts, scaled to your number of guests.",
          },
        ],
      },
    },
  },
  {
    id: "le-chesnay-rocquencourt",
    kind: "city",
    slug: { fr: "traiteur-le-chesnay-rocquencourt", en: "caterer-le-chesnay-rocquencourt" },
    image: "NGALAM-TRAITEUR-20230805-202716-jpg.jpg",
    city: { name: "Le Chesnay-Rocquencourt", postalCode: "78150", department: "Yvelines" },
    content: {
      fr: {
        title: "Traiteur au Chesnay-Rocquencourt (78150) | Ngalam Traiteur",
        description:
          "Traiteur au Chesnay-Rocquencourt : buffets, cocktails, repas de fête, mariages et événements d'entreprise. Commune voisine de Bailly, livraison rapide. Devis sur demande.",
        navLabel: "Traiteur Le Chesnay-Rocquencourt",
        eyebrow: "Le Chesnay-Rocquencourt · 78150",
        h1: "Traiteur au Chesnay-Rocquencourt",
        intro:
          "Au Chesnay-Rocquencourt, Ngalam Traiteur prépare vos buffets, cocktails et repas de fête, livrés chez vous ou dans votre salle de réception.",
        bodyTitle: "Un traiteur tout proche du Chesnay-Rocquencourt",
        body: [
          "Le Chesnay-Rocquencourt est voisin de Bailly : nous y intervenons rapidement, pour les petites réceptions comme pour les grands événements.",
          "Anniversaires, fêtes de famille, départs en retraite, repas d'entreprise ou mariages : chaque menu est construit avec vous, de l'entrée au dessert, avec livraison seule ou service sur place.",
        ],
        highlights: [
          { title: "Commune voisine", text: "Voisins de Bailly, nous sommes à quelques minutes." },
          { title: "Livraison & service", text: "Plats livrés à l'heure convenue, service sur place en option." },
          { title: "Menus sur mesure", text: "Une proposition adaptée à vos invités et à votre budget." },
        ],
        faq: [
          {
            q: "Livrez-vous au Chesnay-Rocquencourt ?",
            a: "Oui, nous livrons dans toute la commune du Chesnay-Rocquencourt (78150), à domicile, en salle ou en entreprise.",
          },
          {
            q: "Pouvez-vous préparer un pot de départ ou un repas d'équipe ?",
            a: "Oui. Buffets, cocktails et repas pour les événements professionnels font partie de nos prestations : indiquez-nous le nombre de participants et le format souhaité.",
          },
        ],
      },
      en: {
        title: "Caterer in Le Chesnay-Rocquencourt (78150) | Ngalam Traiteur",
        description:
          "Caterer in Le Chesnay-Rocquencourt: buffets, cocktail parties, celebration meals, weddings and corporate events. Next door to Bailly, fast delivery. Quotes on request.",
        navLabel: "Caterer Le Chesnay-Rocquencourt",
        eyebrow: "Le Chesnay-Rocquencourt · 78150",
        h1: "Caterer in Le Chesnay-Rocquencourt",
        intro:
          "In Le Chesnay-Rocquencourt, Ngalam Traiteur prepares your buffets, cocktail parties and celebration meals, delivered to your home or reception venue.",
        bodyTitle: "A caterer right next to Le Chesnay-Rocquencourt",
        body: [
          "Le Chesnay-Rocquencourt is Bailly's neighbour, so we can get there quickly, for small gatherings and large events alike.",
          "Birthdays, family celebrations, retirement parties, company meals or weddings: every menu is built with you, from starter to dessert, delivered only or with on-site service.",
        ],
        highlights: [
          { title: "Next door", text: "As Bailly's neighbour, we are minutes away." },
          { title: "Delivery & service", text: "Food delivered at the agreed time, on-site service as an option." },
          { title: "Tailor-made menus", text: "A proposal suited to your guests and budget." },
        ],
        faq: [
          {
            q: "Do you deliver to Le Chesnay-Rocquencourt?",
            a: "Yes, we deliver throughout Le Chesnay-Rocquencourt (78150): homes, venues and offices.",
          },
          {
            q: "Can you cater a leaving party or team meal?",
            a: "Yes. Buffets, cocktail receptions and meals for corporate events are part of what we do: tell us the number of people and the format you have in mind.",
          },
        ],
      },
    },
  },
  {
    id: "noisy-le-roi",
    kind: "city",
    slug: { fr: "traiteur-noisy-le-roi", en: "caterer-noisy-le-roi" },
    image: "NGALAM-TRAITEUR-20230903-003425-jpg.jpg",
    city: { name: "Noisy-le-Roi", postalCode: "78590", department: "Yvelines" },
    content: {
      fr: {
        title: "Traiteur à Noisy-le-Roi (78590) – Buffets & réceptions | Ngalam Traiteur",
        description:
          "Votre traiteur de proximité à Noisy-le-Roi : buffets, cocktails, repas de fête et mariages préparés à Bailly, juste à côté. Livraison et service. Devis sur demande.",
        navLabel: "Traiteur Noisy-le-Roi",
        eyebrow: "Noisy-le-Roi · 78590",
        h1: "Traiteur à Noisy-le-Roi",
        intro:
          "Votre traiteur de proximité à Noisy-le-Roi : buffets, cocktails, repas de fête et mariages préparés dans notre cuisine de Bailly, juste à côté.",
        bodyTitle: "Le traiteur d'à côté",
        body: [
          "Noisy-le-Roi et Bailly sont voisines : notre cuisine est à quelques minutes de chez vous. C'est idéal pour une réception à la maison, un anniversaire au jardin ou une fête de famille, avec des plats livrés juste à temps.",
          "Nous vous accompagnons de la composition du menu jusqu'au service le jour J, pour que vous puissiez profiter pleinement de vos invités.",
        ],
        highlights: [
          { title: "Juste à côté", text: "Notre cuisine est dans la commune voisine, à Bailly." },
          { title: "Réceptions à domicile", text: "Anniversaires, fêtes de famille et repas entre amis." },
          { title: "Depuis 2004", text: "Plus de 20 ans à cuisiner pour les événements de la région." },
        ],
        faq: [
          {
            q: "Livrez-vous à Noisy-le-Roi ?",
            a: "Oui, nous livrons dans toute la commune de Noisy-le-Roi (78590), avec ou sans service sur place.",
          },
          {
            q: "Comment se passe la livraison ?",
            a: "Nous convenons ensemble de l'heure et du lieu de livraison. Selon la formule choisie, nous pouvons aussi installer le buffet et assurer le service.",
          },
        ],
      },
      en: {
        title: "Caterer in Noisy-le-Roi (78590) – Buffets & receptions | Ngalam Traiteur",
        description:
          "Your local caterer in Noisy-le-Roi: buffets, cocktail parties, celebration meals and weddings prepared next door in Bailly. Delivery and service. Quotes on request.",
        navLabel: "Caterer Noisy-le-Roi",
        eyebrow: "Noisy-le-Roi · 78590",
        h1: "Caterer in Noisy-le-Roi",
        intro:
          "Your local caterer in Noisy-le-Roi: buffets, cocktail parties, celebration meals and weddings prepared in our kitchen next door in Bailly.",
        bodyTitle: "The caterer next door",
        body: [
          "Noisy-le-Roi and Bailly are neighbours, so our kitchen is just minutes from you. It's ideal for a party at home, a birthday in the garden or a family celebration, with food delivered just in time.",
          "We support you from designing the menu to serving on the day, so you can fully enjoy your guests.",
        ],
        highlights: [
          { title: "Right next door", text: "Our kitchen is in the neighbouring town of Bailly." },
          { title: "Parties at home", text: "Birthdays, family celebrations and meals with friends." },
          { title: "Since 2004", text: "Over 20 years cooking for events in the area." },
        ],
        faq: [
          {
            q: "Do you deliver to Noisy-le-Roi?",
            a: "Yes, we deliver throughout Noisy-le-Roi (78590), with or without on-site service.",
          },
          {
            q: "How does delivery work?",
            a: "We agree on the delivery time and place together. Depending on the package, we can also set up the buffet and serve.",
          },
        ],
      },
    },
  },
  {
    id: "saint-cyr-l-ecole",
    kind: "city",
    slug: { fr: "traiteur-saint-cyr-l-ecole", en: "caterer-saint-cyr-l-ecole" },
    image: "NGALAM-TRAITEUR-IMG-20230714-WA0021-jpg.jpg",
    city: { name: "Saint-Cyr-l'École", postalCode: "78210", department: "Yvelines" },
    content: {
      fr: {
        title: "Traiteur à Saint-Cyr-l'École (78210) | Ngalam Traiteur",
        description:
          "Traiteur à Saint-Cyr-l'École : mariages, anniversaires, baptêmes, buffets et événements d'entreprise. Menus sur mesure, livraison et service. Devis sur demande.",
        navLabel: "Traiteur Saint-Cyr-l'École",
        eyebrow: "Saint-Cyr-l'École · 78210",
        h1: "Traiteur à Saint-Cyr-l'École",
        intro:
          "Mariages, anniversaires, baptêmes ou événements d'entreprise à Saint-Cyr-l'École : des menus sur mesure, livrés et servis par Ngalam Traiteur.",
        bodyTitle: "De l'autre côté de la plaine de Versailles",
        body: [
          "Saint-Cyr-l'École se trouve à quelques minutes de notre cuisine de Bailly, en traversant la plaine de Versailles. Nous y livrons nos buffets, plats et desserts, et pouvons assurer le service à domicile, en salle ou dans vos locaux.",
          "Nous intervenons également dans les communes voisines comme Fontenay-le-Fleury, Bois-d'Arcy, Guyancourt ou Montigny-le-Bretonneux.",
        ],
        highlights: [
          { title: "Tout proche", text: "Quelques minutes de route depuis notre cuisine de Bailly." },
          { title: "Fêtes de famille", text: "Baptêmes, communions, anniversaires et mariages." },
          { title: "Entreprises", text: "Buffets et cocktails pour vos événements professionnels." },
        ],
        faq: [
          {
            q: "Livrez-vous à Saint-Cyr-l'École ?",
            a: "Oui, nous livrons à Saint-Cyr-l'École (78210) et dans les communes voisines, avec ou sans service sur place.",
          },
          {
            q: "Proposez-vous des menus pour les baptêmes et communions ?",
            a: "Oui, nous composons des menus pour toutes les fêtes de famille : buffets, cocktails, repas servis et desserts.",
          },
        ],
      },
      en: {
        title: "Caterer in Saint-Cyr-l'École (78210) | Ngalam Traiteur",
        description:
          "Caterer in Saint-Cyr-l'École: weddings, birthdays, christenings, buffets and corporate events. Tailor-made menus, delivery and service. Quotes on request.",
        navLabel: "Caterer Saint-Cyr-l'École",
        eyebrow: "Saint-Cyr-l'École · 78210",
        h1: "Caterer in Saint-Cyr-l'École",
        intro:
          "Weddings, birthdays, christenings or corporate events in Saint-Cyr-l'École: tailor-made menus, delivered and served by Ngalam Traiteur.",
        bodyTitle: "Just across the Versailles plain",
        body: [
          "Saint-Cyr-l'École is a few minutes from our kitchen in Bailly, across the Versailles plain. We deliver our buffets, dishes and desserts there and can provide service at home, in a venue or at your offices.",
          "We also cater in neighbouring towns such as Fontenay-le-Fleury, Bois-d'Arcy, Guyancourt and Montigny-le-Bretonneux.",
        ],
        highlights: [
          { title: "Close by", text: "A few minutes' drive from our kitchen in Bailly." },
          { title: "Family celebrations", text: "Christenings, communions, birthdays and weddings." },
          { title: "Companies", text: "Buffets and cocktail receptions for corporate events." },
        ],
        faq: [
          {
            q: "Do you deliver to Saint-Cyr-l'École?",
            a: "Yes, we deliver to Saint-Cyr-l'École (78210) and neighbouring towns, with or without on-site service.",
          },
          {
            q: "Do you offer menus for christenings and communions?",
            a: "Yes, we create menus for all family celebrations: buffets, cocktail receptions, served meals and desserts.",
          },
        ],
      },
    },
  },

  // ─── Services ─────────────────────────────────────────────────────────────
  {
    id: "mariage",
    kind: "service",
    slug: { fr: "traiteur-mariage", en: "wedding-caterer" },
    image: "20230102_001236.jpg",
    serviceType: "Wedding catering",
    content: {
      fr: {
        title: "Traiteur mariage – Versailles, Yvelines & Paris | Ngalam Traiteur",
        description:
          "Traiteur pour votre mariage dans les Yvelines, à Versailles et à Paris : vin d'honneur, cocktail, dîner, desserts et pièce montée. Menu sur mesure et service le jour J.",
        navLabel: "Traiteur mariage",
        eyebrow: "Traiteur mariage",
        h1: "Traiteur mariage dans les Yvelines et à Paris",
        intro:
          "Vin d'honneur, cocktail, dîner et pièce montée : nous composons avec vous le menu de votre mariage et nous occupons de la cuisine le jour J, pour que vous profitiez de chaque instant.",
        bodyTitle: "Un menu de mariage qui vous ressemble",
        body: [
          "Chaque mariage est unique. Nous commençons par vous écouter : nombre d'invités, lieu de réception, style de la soirée, envies et besoins particuliers. Nous vous proposons ensuite un menu complet, du vin d'honneur au dessert, et un devis détaillé.",
          "Pièces cocktail, mezzés, entrées raffinées, plats mijotés, buffets de desserts, macarons et pièces montées : notre carte s'adapte à tous les styles de réception, à Bailly, Versailles, dans toutes les Yvelines et à Paris.",
        ],
        highlights: [
          { title: "Vin d'honneur & cocktail", text: "Des bouchées salées et sucrées pour accueillir vos invités." },
          { title: "Dîner sur mesure", text: "Entrée, plat et dessert composés selon vos goûts." },
          { title: "Desserts & pièce montée", text: "Gâteaux, macarons et buffets sucrés pour finir en beauté." },
        ],
        faq: [
          {
            q: "Combien de temps à l'avance réserver son traiteur de mariage ?",
            a: "Contactez-nous dès que la date et le lieu sont fixés, surtout pour un mariage au printemps ou en été. Nous vous confirmons rapidement nos disponibilités.",
          },
          {
            q: "Assurez-vous le service pendant le mariage ?",
            a: "Oui. Selon la formule choisie, notre équipe installe le buffet, sert le cocktail et le repas, et veille au bon déroulement du service.",
          },
          {
            q: "Peut-on adapter le menu aux besoins de nos invités ?",
            a: "Indiquez-nous les besoins de vos invités (végétarien, sans porc, etc.) lors de votre demande : nous en discutons ensemble pour composer le menu.",
          },
        ],
      },
      en: {
        title: "Wedding caterer – Versailles, Yvelines & Paris | Ngalam Traiteur",
        description:
          "Wedding catering in the Yvelines, Versailles and Paris: drinks reception, cocktail hour, dinner, desserts and wedding cake. Tailor-made menu and service on the day.",
        navLabel: "Wedding catering",
        eyebrow: "Wedding catering",
        h1: "Wedding caterer in the Yvelines and Paris",
        intro:
          "Drinks reception, cocktail hour, dinner and wedding cake: we design your wedding menu with you and take care of the food on the day, so you can enjoy every moment.",
        bodyTitle: "A wedding menu that reflects you",
        body: [
          "Every wedding is unique. We start by listening: number of guests, venue, style of the evening, wishes and specific needs. We then propose a complete menu, from the drinks reception to dessert, with a detailed quote.",
          "Cocktail bites, mezze, refined starters, slow-cooked mains, dessert buffets, macarons and wedding cakes: our menu adapts to every style of reception, in Bailly, Versailles, across the Yvelines and in Paris.",
        ],
        highlights: [
          { title: "Drinks & cocktail hour", text: "Sweet and savoury bites to welcome your guests." },
          { title: "Tailor-made dinner", text: "Starter, main and dessert built around your tastes." },
          { title: "Desserts & wedding cake", text: "Cakes, macarons and dessert buffets to end on a high." },
        ],
        faq: [
          {
            q: "How far in advance should we book our wedding caterer?",
            a: "Get in touch as soon as your date and venue are set, especially for a spring or summer wedding. We will quickly confirm our availability.",
          },
          {
            q: "Do you provide service during the wedding?",
            a: "Yes. Depending on the package, our team sets up the buffet, serves the cocktail hour and the meal, and makes sure service runs smoothly.",
          },
          {
            q: "Can the menu be adapted to our guests' needs?",
            a: "Let us know your guests' needs (vegetarian, no pork, etc.) in your request and we will work out the menu together.",
          },
        ],
      },
    },
  },
  {
    id: "buffet-cocktail",
    kind: "service",
    slug: { fr: "buffet-cocktail-traiteur", en: "buffet-cocktail-catering" },
    image: "20220608_182022.jpg",
    serviceType: "Buffet and cocktail catering",
    content: {
      fr: {
        title: "Buffet & cocktail dînatoire – Yvelines & Paris | Ngalam Traiteur",
        description:
          "Buffets salés et sucrés et cocktails dînatoires pour vos fêtes, anniversaires et réceptions à Bailly, Versailles, dans les Yvelines et à Paris. Livrés ou servis.",
        navLabel: "Buffets & cocktails",
        eyebrow: "Buffets & cocktails",
        h1: "Buffets et cocktails dînatoires",
        intro:
          "Des buffets généreux et colorés et des cocktails dînatoires raffinés pour vos fêtes, anniversaires, inaugurations et réceptions, à Bailly, Versailles, dans les Yvelines et à Paris.",
        bodyTitle: "Salé, sucré, chaud ou froid : un buffet à votre image",
        body: [
          "Verrines, mezzés libanais, bouchées, mini-burgers, tartelettes, plats chauds et desserts : nous composons un buffet varié qui plaît à tous vos invités et se déguste debout comme assis.",
          "Pour un cocktail dînatoire, nous prévoyons des pièces en quantité suffisante pour remplacer un repas, avec un bon équilibre entre salé et sucré. Livraison seule ou installation et service sur place : vous choisissez la formule.",
        ],
        highlights: [
          { title: "Verrines & mezzés", text: "Des pièces colorées, faciles à déguster." },
          { title: "Chaud & froid", text: "Plats mijotés, bouchées et desserts au même buffet." },
          { title: "Livré ou servi", text: "Livraison seule ou installation et service sur place." },
        ],
        faq: [
          {
            q: "Quelle différence entre un buffet et un cocktail dînatoire ?",
            a: "Au buffet, les invités se servent des plats présentés sur table. Le cocktail dînatoire se compose de pièces individuelles dégustées debout, en quantité suffisante pour remplacer un repas.",
          },
          {
            q: "Combien de pièces prévoir par personne ?",
            a: "Cela dépend de l'heure et de la durée de votre événement. Nous calculons les quantités avec vous au moment du devis.",
          },
        ],
      },
      en: {
        title: "Buffet & cocktail catering – Yvelines & Paris | Ngalam Traiteur",
        description:
          "Sweet and savoury buffets and cocktail receptions for parties, birthdays and receptions in Bailly, Versailles, the Yvelines and Paris. Delivered or served.",
        navLabel: "Buffets & cocktails",
        eyebrow: "Buffets & cocktails",
        h1: "Buffets and cocktail receptions",
        intro:
          "Generous, colourful buffets and refined cocktail receptions for parties, birthdays, launches and receptions in Bailly, Versailles, the Yvelines and Paris.",
        bodyTitle: "Sweet, savoury, hot or cold: a buffet that suits you",
        body: [
          "Verrines, Lebanese mezze, canapés, mini burgers, tartlets, hot dishes and desserts: we put together a varied buffet that pleases every guest, standing or seated.",
          "For a cocktail reception, we plan enough bites to replace a meal, with a good balance of sweet and savoury. Delivery only, or set-up and on-site service: you choose.",
        ],
        highlights: [
          { title: "Verrines & mezze", text: "Colourful bites that are easy to enjoy." },
          { title: "Hot & cold", text: "Slow-cooked dishes, canapés and desserts on one buffet." },
          { title: "Delivered or served", text: "Delivery only, or set-up and on-site service." },
        ],
        faq: [
          {
            q: "What's the difference between a buffet and a cocktail reception?",
            a: "With a buffet, guests serve themselves from dishes laid out on a table. A cocktail reception is made of individual bites eaten standing, in enough quantity to replace a meal.",
          },
          {
            q: "How many pieces per person should we plan?",
            a: "It depends on the time and length of your event. We work out the quantities with you when preparing the quote.",
          },
        ],
      },
    },
  },
  {
    id: "entreprise",
    kind: "service",
    slug: { fr: "traiteur-entreprise", en: "corporate-catering" },
    image: "20230603_170736.jpg",
    serviceType: "Corporate catering",
    content: {
      fr: {
        title: "Traiteur entreprise & séminaires – Yvelines & Paris | Ngalam Traiteur",
        description:
          "Traiteur pour entreprises : séminaires, repas d'équipe, inaugurations, pots de départ et soirées clients à Versailles, dans les Yvelines et à Paris. Devis clair.",
        navLabel: "Traiteur entreprise",
        eyebrow: "Événements professionnels",
        h1: "Traiteur pour entreprises et séminaires",
        intro:
          "Séminaires, repas d'équipe, inaugurations, pots de départ ou soirées clients : un traiteur pour vos événements professionnels à Versailles, dans les Yvelines et à Paris.",
        bodyTitle: "Vos événements d'entreprise, sans contrainte",
        body: [
          "Nous livrons dans vos locaux ou sur le lieu de votre événement, à l'heure convenue, des buffets, cocktails ou repas chauds adaptés au format de votre journée : déjeuner de travail, séminaire, cocktail de fin de journée ou soirée.",
          "Nous établissons un devis clair selon le nombre de participants et la formule choisie. Le paiement se fait par virement bancaire ou en espèces.",
        ],
        highlights: [
          { title: "Tous formats", text: "Déjeuners, cocktails, séminaires, inaugurations et soirées." },
          { title: "Devis clair", text: "Un devis détaillé selon le nombre de participants." },
          { title: "Livré ou servi", text: "Livraison dans vos locaux ou service sur place." },
        ],
        faq: [
          {
            q: "Dans quelles villes livrez-vous les entreprises ?",
            a: "Nous livrons les entreprises dans toute l'Île-de-France : Versailles, Vélizy-Villacoublay, Saint-Quentin-en-Yvelines, Paris, La Défense et au-delà.",
          },
          {
            q: "Comment obtenir un devis pour mon entreprise ?",
            a: "Envoyez-nous la date, le lieu, le nombre de participants et le format souhaité via le formulaire ou par téléphone : nous revenons vers vous avec une proposition.",
          },
        ],
      },
      en: {
        title: "Corporate catering & seminars – Yvelines & Paris | Ngalam Traiteur",
        description:
          "Corporate catering: seminars, team meals, launches, leaving parties and client evenings in Versailles, the Yvelines and Paris. Clear, detailed quotes.",
        navLabel: "Corporate catering",
        eyebrow: "Corporate events",
        h1: "Catering for companies and seminars",
        intro:
          "Seminars, team meals, launches, leaving parties or client evenings: a caterer for your corporate events in Versailles, the Yvelines and Paris.",
        bodyTitle: "Corporate events made easy",
        body: [
          "We deliver to your offices or event venue at the agreed time: buffets, cocktail receptions or hot meals suited to your day, whether it's a working lunch, a seminar, an end-of-day cocktail or an evening event.",
          "We provide a clear quote based on the number of participants and the package chosen. Payment is by bank transfer or cash.",
        ],
        highlights: [
          { title: "Every format", text: "Lunches, cocktail receptions, seminars, launches and evenings." },
          { title: "Clear quote", text: "A detailed quote based on the number of participants." },
          { title: "Delivered or served", text: "Delivery to your offices or on-site service." },
        ],
        faq: [
          {
            q: "Which towns do you deliver to for companies?",
            a: "We deliver to companies throughout the Île-de-France: Versailles, Vélizy-Villacoublay, Saint-Quentin-en-Yvelines, Paris, La Défense and beyond.",
          },
          {
            q: "How do I get a quote for my company?",
            a: "Send us the date, venue, number of participants and preferred format via the form or by phone, and we will come back to you with a proposal.",
          },
        ],
      },
    },
  },
];

export const cityLandings = landings.filter((l) => l.kind === "city");
export const serviceLandings = landings.filter((l) => l.kind === "service");

export function findLanding(locale: Locale, slug: string): Landing | undefined {
  return landings.find((l) => l.slug[locale] === slug);
}

// Landing page for a town name, if one exists (used to turn chips into links).
export function landingForCity(name: string): Landing | undefined {
  return cityLandings.find((l) => l.city?.name === name);
}

// Homepage service cards → their landing page.
export const serviceKeyToLanding: Record<string, string> = {
  mariage: "mariage",
  buffet: "buffet-cocktail",
  event: "entreprise",
};

export function landingById(id: string): Landing | undefined {
  return landings.find((l) => l.id === id);
}
