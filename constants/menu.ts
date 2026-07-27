export type MenuItem = {
  name: string;
  price: string;
  description?: string;
};

export type MenuGroup = {
  eyebrow: string;
  title: string;
  items: MenuItem[];
  image?: {
    src: string;
    alt: string;
  };
};

export type MenuCategoryContent = {
  heading: string;
  groups: MenuGroup[];
};

export const MENU_CATEGORIES = [
  { id: "startera", label: "Startera" },
  { id: "pizza-pasta", label: "Pizza & Pasta" },
  { id: "sofrat-tradicionale", label: "Sofrat Tradicionale" },
  { id: "skara-furra", label: "Skara & Furra" },
  { id: "embelsira", label: "Ëmbëlsira" },
  { id: "pijet", label: "Pijet" },
] as const;

export type MenuCategoryId = (typeof MENU_CATEGORIES)[number]["id"];

export const MENU_CONTENT: Record<MenuCategoryId, MenuCategoryContent> = {
  startera: {
    heading: "Ushqimet Tradicionale",
    groups: [
      {
        eyebrow: "Shija e Mëngjesit",
        title: "1. Mëngjesi",
        items: [
          {
            name: "Supë Shtëpie",
            price: "2.00€",
            description:
              "Supë e ngrohtë shtëpie e përgatitur me lëng mishi të freskët dhe perime sezonale.",
          },
          {
            name: "Qorbë Viçi",
            price: "2.50€",
            description:
              "Qorbë tradicionale me mish viçi të zgjedhur dhe erëza shtëpiake.",
          },
          {
            name: "Qorbë Pule",
            price: "2.00€",
            description:
              "Supë e lehtë pule me perime të freskëta dhe erëza natyrale.",
          },
          {
            name: "Omlet Natyral",
            price: "2.00€",
            description:
              "Omlet klasik me vezë të freskëta, i përgatitur në stilin shtëpiak.",
          },
          {
            name: "Omlet me Perime",
            price: "2.50€",
            description:
              "Omlet me përzierje perimesh sezonale të pjekura me kujdes.",
          },
          {
            name: "Omlet me Përshutë",
            price: "4.50€",
            description:
              "Omlet i pasur me përshutë të zgjedhur dhe vezë të freskëta.",
          },
          {
            name: "Vezë në Sy",
            price: "2.00€",
            description:
              "Vezë të skuqura në stilin klasik, të shërbyera të ngrohta.",
          },
          {
            name: "Llokuma",
            price: "4.00€",
            description:
              "Llokuma tradicionale të njomëta, të shërbyera me mjaltë ose sheqer pluhur.",
          },
          {
            name: "Mëngjes për 2 Persona",
            price: "12.00€",
            description:
              "Përzgjedhje e plotë mëngjesi për dy persona me specialitetet e shtëpisë.",
          },
        ],
        image: {
          src: "/sallata.svg",
          alt: "Sallatë e dekoruar e shërbyer në pjatë",
        },
      },
      {
        eyebrow: "Freskia e Natyrës",
        title: "2. Sallatat",
        items: [
          {
            name: "Sallatë Shtëpie Mix",
            price: "3.00€",
            description:
              "Përzierje e freskët perimesh sezonale me vaj ulliri dhe erëza.",
          },
          {
            name: "Sallatë Shope",
            price: "3.00€",
            description:
              "Domate, kastravec, qepë dhe djathë i bardhë në stilin klasik shop.",
          },
          {
            name: "Sallatë Greke",
            price: "3.50€",
            description:
              "Sallatë greke me djathë feta, ullinj, domate dhe vaj ulliri.",
          },
          {
            name: "Sallatë Rukola",
            price: "4.50€",
            description:
              "Rukola e freskët me djathë parmesan dhe vaj ulliri ekstra të virgjër.",
          },
          {
            name: "Sallatë Natyrale",
            price: "4.50€",
            description:
              "Përzgjedhje e pastër perimesh natyrale të sezonit.",
          },
          {
            name: "Sallatë Caprese",
            price: "5.00€",
            description:
              "Mozzarella e freskët, domate dhe borzilok me vaj ulliri.",
          },
        ],
        image: {
          src: "/tave.svg",
          alt: "Pjatë tradicionale e përgatitur në tavë qeramike",
        },
      },
      {
        eyebrow: "Nisja e Sofres",
        title: "3. Antipastat",
        items: [
          {
            name: "Djathë i Kombinuar",
            price: "4.50€",
            description:
              "Përzgjedhje djathërash lokale të shërbyera me garniturë.",
          },
          {
            name: "Paragjellë e Ftohtë",
            price: "6.00€",
            description:
              "Përzierje antipastash të ftohta me specialitetet e shtëpisë.",
          },
          {
            name: "Kërpudha të Fërguara",
            price: "5.00€",
            description:
              "Kërpudha të freskëta të fërguara me erëza dhe hudhër.",
          },
          {
            name: "Speca të Marinuar pa Djegës",
            price: "1.50€",
            description:
              "Speca të marinuar në vaj, me shije të butë dhe aromatike.",
          },
          {
            name: "Speca të Marinuar Djegës",
            price: "1.50€",
            description:
              "Speca të marinuar me shije të theksuar djegëse.",
          },
          {
            name: "Brusketë",
            price: "2.50€",
            description:
              "Bukë e pjekur me toppings të freskët sipas stilit italian.",
          },
          {
            name: "Pomfrit",
            price: "2.00€",
            description:
              "Patate të skuqura të krisura, të shërbyera të ngrohta.",
          },
        ],
      },
    ],
  },
  "pizza-pasta": {
    heading: "Pizza & Pasta",
    groups: [
      {
        eyebrow: "Nga Furra e Pizës",
        title: "6. Pizza",
        items: [
          {
            name: "Pizza Margarita",
            price: "4.50€",
            description:
              "Salcë domateje, mozzarella dhe borzilok i freskët.",
          },
          {
            name: "Pizza Përshut",
            price: "5.20€",
            description:
              "Salcë domateje, mozzarella dhe përshutë e zgjedhur.",
          },
          {
            name: "Pizza Suxhuk",
            price: "5.00€",
            description:
              "Salcë domateje, mozzarella dhe suxhuk tradicional.",
          },
          {
            name: "Pizza Shtëpie",
            price: "5.50€",
            description:
              "Salcë domateje, mozzarella, kërpudha, speca dhe ullinj.",
          },
          {
            name: "Pizza Mozzarella",
            price: "4.80€",
            description:
              "Salcë domateje dhe mozzarella e bollshme e freskët.",
          },
          {
            name: "Pizza Tuna",
            price: "6.00€",
            description:
              "Salcë domateje, mozzarella, ton, qepë dhe ullinj.",
          },
        ],
      },
      {
        eyebrow: "Rizoto e Freskët",
        title: "7. Rizoto",
        items: [
          {
            name: "Rizoto me Perime",
            price: "4.50€",
            description:
              "Oriz kremoz me përzierje perimesh sezonale.",
          },
          {
            name: "Rizoto Pule",
            price: "5.00€",
            description:
              "Rizoto me mish pule të butë dhe erëza aromatike.",
          },
          {
            name: "Rizoto Viçi",
            price: "5.50€",
            description:
              "Rizoto me copëza mishi viçi dhe kërpudha të freskëta.",
          },
        ],
        image: {
          src: "/pasta.svg",
          alt: "Pasta e shërbyer me salcë domateje dhe borzilok",
        },
      },
      {
        eyebrow: "Pasta e Klasikëve",
        title: "8. Pasta",
        items: [
          {
            name: "Pasta Boloneze",
            price: "4.50€",
            description:
              "Pasta me salcë klasikë boloneze nga mishi i viçit.",
          },
          {
            name: "Pasta Pesto",
            price: "4.50€",
            description:
              "Pasta me salcë pesto nga borziloku i freskët dhe djathë.",
          },
          {
            name: "Pasta Napoli",
            price: "4.00€",
            description:
              "Pasta me salcë domateje napolitane dhe erëza.",
          },
          {
            name: "Pasta Karbonara",
            price: "5.00€",
            description:
              "Pasta kremozë me vezë, djathë dhe përshutë.",
          },
        ],
      },
    ],
  },
  "sofrat-tradicionale": {
    heading: "Sofrat Tradicionale",
    groups: [
      {
        eyebrow: "Shija e Traditës",
        title: "5. Sofra Tradicionale",
        items: [
          {
            name: "Set për Dy Persona",
            price: "26.00€",
            description:
              "Sofër e pasur me fli, pite, speca me kajmak, turshi, djathë dhe gatime tradicionale.",
          },
          {
            name: "Set për Tre Persona",
            price: "39.00€",
            description:
              "Përzgjedhje e zgjeruar tradicionale me specialitetet e shtëpisë për tre persona.",
          },
          {
            name: "Set për Katër Persona",
            price: "52.00€",
            description:
              "Sofër e plotë tradicionale me të gjitha gatimet më të mira për katër persona.",
          },
        ],
        image: {
          src: "/tradicionale.svg",
          alt: "Sofra tradicionale me pjata dhe bukë të shërbyera në drunj",
        },
      },
    ],
  },
  "skara-furra": {
    heading: "Skara & Furra",
    groups: [
      {
        eyebrow: "Mishi i Freskët & Cilësor",
        title: "9. Specialitete Nga Skara",
        items: [
          {
            name: "Biftek Natyral",
            price: "12.00€",
            description:
              "Biftek viçi i pjekur në skarë, i shërbyer me garniturë.",
          },
          {
            name: "Ramstek Natyral",
            price: "11.00€",
            description:
              "Ramstek i butë i pjekur në skarë me erëza shtëpiake.",
          },
          {
            name: "Tomahawk Steak",
            price: "28.00€",
            description:
              "Tomahawk steak premium i pjekur në skarë sipas dëshirës.",
          },
          {
            name: "Qebapa",
            price: "6.00€",
            description:
              "Qebapa tradicionalë të pjekur në skarë, të shërbyer të ngrohtë.",
          },
          {
            name: "Pljeskavicë",
            price: "5.50€",
            description:
              "Pljeskavicë e pjekur në skarë me erëza tradicionale.",
          },
          {
            name: "Suxhuk në Skarë",
            price: "5.00€",
            description:
              "Suxhuk i pjekur në skarë me shije të theksuar.",
          },
        ],
        image: {
          src: "/skara.svg",
          alt: "Mish i pjekur në skarë i shërbyer në dërrasë druri",
        },
      },
      {
        eyebrow: "E Përgatitur me Dashuri",
        title: "10. Specialitete Nga Furra",
        items: [
          {
            name: "Biftek Viçi i Gatuar në Furrë",
            price: "13.00€",
            description:
              "Biftek viçi i gatuar ngadalë në furrë me erëza dhe lëng mishi.",
          },
          {
            name: "Mish Furre",
            price: "10.00€",
            description:
              "Mish i pjekur në furrë me perime sezonale.",
          },
          {
            name: "Tavë Furre",
            price: "9.00€",
            description:
              "Tavë tradicionale e pjekur në furrë me mish dhe perime.",
          },
        ],
      },
      {
        eyebrow: "Distinkt me Shije",
        title: "11. Specialitete Me Pulë",
        items: [
          {
            name: "File Pule Natyral",
            price: "6.50€",
            description:
              "File pule e pjekur natyrale, e shërbyer me garniturë.",
          },
          {
            name: "File Pule me Mozzarella",
            price: "7.50€",
            description:
              "File pule e mbushur me mozzarella dhe erëza.",
          },
          {
            name: "Chicken Fingers",
            price: "5.50€",
            description:
              "Copëza pule të krisura, të shërbyera me salcë.",
          },
          {
            name: "Krahë Pule",
            price: "5.00€",
            description:
              "Krahë pule të pjekura me marinadë shtëpiake.",
          },
        ],
        image: {
          src: "/specialitet.svg",
          alt: "Sallatë e freskët e shërbyer në ambient tradicional",
        },
      },
      {
        eyebrow: "Për Raste të Veçanta",
        title: "12. Specialitete të Veçanta",
        items: [
          {
            name: "Biftek 1kg",
            price: "60.00€",
            description:
              "Biftek premium 1kg, i pjekur sipas dëshirës suaj.",
          },
          {
            name: "Qengj me Porosi",
            price: "120.00€",
            description:
              "Qengj i plotë i përgatitur me porosi për raste të veçanta.",
          },
        ],
      },
    ],
  },
  embelsira: {
    heading: "Ëmbëlsira",
    groups: [
      {
        eyebrow: "Përkëdhelje e Ëmbël",
        title: "13. Ëmbëlsira",
        items: [
          {
            name: "Sheqer Pare",
            price: "2.50€",
            description:
              "Ëmbëlsirë tradicionale me sherbet, e përgatitur me gjalpë dhe arra.",
          },
          {
            name: "Bakllavë",
            price: "3.00€",
            description:
              "Bakllavë shtëpiake me shumë shtresa e mbushur plot arra të shtypura.",
          },
          {
            name: "Tiramisu",
            price: "4.00€",
            description:
              "Ëmbëlsirë e lehtë italiane me kafe, biskota dhe krem maskarpone.",
          },
          {
            name: "Cheesecake me Fruta Mali",
            price: "4.00€",
            description:
              "Cheesecake me bazë biskote dhe salcë të thartë fruta mali.",
          },
          {
            name: "Tespishte",
            price: "2.50€",
            description:
              "Ëmbëlsirë e vjetër tradicionale kosovare e përgatitur me miell të skuqur dhe sherbet.",
          },
          {
            name: "Trileqe",
            price: "2.50€",
            description:
              "Kek i butë i lagur me tre lloje qumështi dhe i mbuluar me karamel.",
          },
        ],
      },
    ],
  },
  pijet: {
    heading: "Pijet",
    groups: [
      {
        eyebrow: "Pijet e Ftohta",
        title: "14. Ujë",
        items: [
          {
            name: "Ujë Natyral",
            price: "1.00€",
            description: "Ujë natyral i freskët.",
          },
          {
            name: "Ujë Mineral",
            price: "1.00€",
            description: "Ujë mineral i gazuar.",
          },
        ],
      },
      {
        eyebrow: "I Ngrohtë & Aromatik",
        title: "15. Çaj",
        items: [
          {
            name: "Çaj Mali",
            price: "1.50€",
            description: "Çaj tradicional mali i shërbyer i ngrohtë.",
          },
          {
            name: "Çaj Frutash",
            price: "1.50€",
            description: "Çaj aromatik me fruta të përzgjedhura.",
          },
          {
            name: "Çaj i Gjelbër",
            price: "1.50€",
            description: "Çaj i gjelbër i lehtë dhe freskues.",
          },
        ],
        image: {
          src: "/kafe.svg",
          alt: "Kafe dhe çaj të shërbyer në ambientin e restorantit",
        },
      },
      {
        eyebrow: "Freski në Çdo Gotë",
        title: "16. Pijet Freskuese",
        items: [
          {
            name: "Coca-Cola",
            price: "2.00€",
          },
          {
            name: "Fanta",
            price: "2.00€",
          },
          {
            name: "Sprite",
            price: "2.00€",
          },
          {
            name: "Ice Tea",
            price: "2.00€",
          },
          {
            name: "Red Bull",
            price: "3.00€",
          },
        ],
      },
      {
        eyebrow: "Shije Frutash",
        title: "17. Lëngjet Freskuese",
        items: [
          {
            name: "Lëng Portokalli",
            price: "2.50€",
          },
          {
            name: "Lëng Molle",
            price: "2.50€",
          },
          {
            name: "Lëng Dredhëze",
            price: "2.50€",
          },
          {
            name: "Limonadë",
            price: "2.50€",
          },
        ],
      },
      {
        eyebrow: "Për Shije të Veçanta",
        title: "18. Pijet Alkoolike",
        items: [
          {
            name: "Whiskey",
            price: "3.00€",
          },
          {
            name: "Vodka",
            price: "3.00€",
          },
          {
            name: "Gin",
            price: "3.00€",
          },
          {
            name: "Tequila",
            price: "3.00€",
          },
          {
            name: "Jägermeister",
            price: "3.00€",
          },
        ],
      },
      {
        eyebrow: "Të Ftohta",
        title: "19. Birrat e Shtëpisë",
        items: [
          {
            name: "Peja",
            price: "2.00€",
          },
          {
            name: "Tuborg",
            price: "2.50€",
          },
          {
            name: "Heineken",
            price: "3.00€",
          },
          {
            name: "Corona",
            price: "3.50€",
          },
        ],
      },
      {
        eyebrow: "Traditë & Shije",
        title: "20. Rakia",
        items: [
          {
            name: "Raki Rrushi",
            price: "2.00€",
          },
          {
            name: "Raki Dardhe",
            price: "2.00€",
          },
          {
            name: "Raki Kumbulle",
            price: "2.00€",
          },
        ],
      },
      {
        eyebrow: "Për Sofrën Tuaj",
        title: "21. Verat e Shtëpisë",
        items: [
          {
            name: "Verë e Bardhë",
            price: "3.00€",
          },
          {
            name: "Verë e Kuqe",
            price: "3.00€",
          },
          {
            name: "Verë Rozë",
            price: "3.00€",
          },
        ],
      },
      {
        eyebrow: "Aromë e Ëmbël",
        title: "22. Likerët",
        items: [
          {
            name: "Baileys",
            price: "3.00€",
          },
          {
            name: "Amaretto",
            price: "3.00€",
          },
          {
            name: "Limoncello",
            price: "3.00€",
          },
        ],
      },
    ],
  },
};
