import { Collection, Project } from "./types";

export const COLLECTIONS: Collection[] = [
  {
    id: "travertine",
    title: "TRAVERTINE",
    titleRu: "Травертин",
    subtitle: "Классическая текстура натурального римского камня в ультратонком исполнении",
    description: "Вдохновленная вековым римским зодчеством, коллекция Травертин воссоздает выразительную слоистую структуру и благородную пористость дикого камня. Гибкость материала позволяет облицовывать круглые колонны, эркеры и радиальные стены с идеальным бесшовным примыканием.",
    badge: "Collection Extra",
    priceFrom: 3500,
    textureCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzSjNUMhD2YB67I8Vw3VG1B2s2CMLFTLW2k3YejSdYYM4zduRiZdt4LIc-XUY6_yxHweHFcZE0XI2OM5NaUk1-WMjUoHnnPIIa6_uiU9nX0gWhGLEFfDc5HY6Hk26QlsIx3nI5zEnnARwxcFOckv_iW3oWSzI2TUXimuZHkjekPzL-_KnuPf_SXluBGVOuMWNPfyVobbECK2JTFmfnu4ToaILwDNK1UE2CvsZ1funRoTilJZVqXWEeWKDh0pvmgXxF6VjfFn1BFXRQ",
    bannerImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcjl7PXP1otCjZ6awrEvGu9-XAz1pTm0RzmO452_oIunn7SFERtXq7okfVkgGafpfPFc4iDLwh22a-VlxHlihur1MXIQM_cySVdyq1avlnC9pqHTbslJCCksRPt699tNSMROEaL9uuIIFFdZpEy9-3POPnGIHF5tPfVyK1dkA_F0fHaPgWCwDneOgIBn877_Ib3X7sYJKaHCwka2Xtu3YfjJwqIabVEzsj0kBobWgXTdajcKfBC-JVvFHSBTmk9zCFchLMhrokwbh2",
    specs: [
      { label: "Толщина листа", value: "3.5 - 4.2 мм" },
      { label: "Плотность", value: "1.45 г/см³" },
      { label: "Морозостойкость", value: "F150 (более 150 циклов)" },
      { label: "УФ-устойчивость", value: "Группа 8 (максимальная)" },
      { label: "Температурный диапазон", value: "от -45°C до +120°C" }
    ],
    textures: [
      {
        id: "classic-travertine",
        name: "Римский Травертин",
        imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzSjNUMhD2YB67I8Vw3VG1B2s2CMLFTLW2k3YejSdYYM4zduRiZdt4LIc-XUY6_yxHweHFcZE0XI2OM5NaUk1-WMjUoHnnPIIa6_uiU9nX0gWhGLEFfDc5HY6Hk26QlsIx3nI5zEnnARwxcFOckv_iW3oWSzI2TUXimuZHkjekPzL-_KnuPf_SXluBGVOuMWNPfyVobbECK2JTFmfnu4ToaILwDNK1UE2CvsZ1funRoTilJZVqXWEeWKDh0pvmgXxF6VjfFn1BFXRQ",
        description: "Песочно-бежевые оттенки с глубокими продольными кавернами."
      }
    ],
    items: [
      {
        id: "ds-002",
        name: "Light Grey DS-002",
        price: 3500,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        desc: "Холодный дымчатый оттенок с утонченной горизонтальной текстурой. Идеальное решение для ультрасовременных ванных комнат и минималистичных фасадов."
      },
      {
        id: "cs-725",
        name: "Classic Sand 725",
        price: 3300,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        desc: "Теплый классический оттенок песчаного карьера. Наполняет интерьер уютом, отражая свет в деликатных кавернах текстуры римского камня."
      },
      {
        id: "ts-008",
        name: "Titanium Silver 008",
        price: 3600,
        size: "1200х3000 мм",
        imgUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        desc: "Глубокий серебристо-серый цвет со стальными прожилками. Создан для масштабных архитектурных проектов и акцентных входных групп."
      }
    ]
  },
  {
    id: "concrete",
    title: "CONCRETE",
    titleRu: "Индустриальный бетон",
    subtitle: "Эстетика брутализма и текстурного арт-бетона в легком гибком холсте",
    description: "Бескомпромиссная индустриальная эстетика для современных лофт-пространств и фасадов. Точная передача шероховатости опалубки, пористости бетона и следов естественной патины без нагрузки на несущие конструкции стен.",
    badge: "Loft Style",
    priceFrom: 3000,
    textureCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpA999ouXq2f9Y0KzIvdBIUB_h2M4no0IPJadCNmjEXOxwgCHYZPWAAC5SDZTQ0Klx03jQ9nIGJeQVg-9NdlQTFBArOAYbj9-_ut6HNp8ADXnaG2mnvGly1KsCmi80gww8svwq8-k0zDrHvB9IPE3XA3V0z3RKbiyJY7wGyn03Nn54l9xqoyewliIvpjYR4PaVe_x7P_P0iMJWA6C__8KncPajAPLgt3AJcGDuse2p4GlYVpgkQk8IQ5al9BO0wzGb_rBDEFWnPvP6",
    bannerImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZmkePP9LHOSxDE-KX35MmNLjF_5LPZ-5q11nmpBDJJyyslmaP6ymRtJL1kr2DqwiLkjEKiUk44C7Jey1exMCpzm0UM18nfaEXL61u1S5UE7bvcdjoIVpjCfpo-MMiacMoza8fvo3h0B9OKuge1zSMq3J0-ifEuIpIKvp2lcS5z9RLzuMJ-Gs1MzGzthMn2KG8jpyg2D7AUaDf-cSqUK0zx_UPDB8BUMVl6c2W6QmJUV_MBqelKpYP8n0nUgV85-DF6fuszIuWhYey",
    specs: [
      { label: "Толщина листа", value: "3.0 - 3.8 мм" },
      { label: "Плотность", value: "1.42 г/см³" },
      { label: "Морозостойкость", value: "F150" },
      { label: "Класс горючести", value: "Г1 (слабогорючий / самозатухающий)" },
      { label: "Вес на 1 м²", value: "всего 3.8 - 4.5 кг" }
    ],
    textures: [
      {
        id: "raw-concrete",
        name: "Сырой бетон",
        imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpA999ouXq2f9Y0KzIvdBIUB_h2M4no0IPJadCNmjEXOxwgCHYZPWAAC5SDZTQ0Klx03jQ9nIGJeQVg-9NdlQTFBArOAYbj9-_ut6HNp8ADXnaG2mnvGly1KsCmi80gww8svwq8-k0zDrHvB9IPE3XA3V0z3RKbiyJY7wGyn03Nn54l9xqoyewliIvpjYR4PaVe_x7P_P0iMJWA6C__8KncPajAPLgt3AJcGDuse2p4GlYVpgkQk8IQ5al9BO0wzGb_rBDEFWnPvP6",
        description: "Индустриальная матовая текстура с раковинами и порами натуральной заливки."
      }
    ],
    items: [
      {
        id: "gg-02",
        name: "Loft Smoke GG-02",
        price: 3000,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
        desc: "Светло-серый матовый бетон с тонкими переходами тона. Отлично подходит для создания современных урбанистических офисов и кухонных зон."
      },
      {
        id: "as-45",
        name: "Anthracite Shadow AS-45",
        price: 3200,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
        desc: "Глубокий угольный цвет с благородным шелковистым отливом. Визуально удорожает любое пространство, создавая безупречный фон для мебели."
      }
    ]
  },
  {
    id: "wood",
    title: "WOOD SERIES",
    titleRu: "Натуральное дерево",
    subtitle: "Теплота и рисунок ценных пород древесины без опасности деформации и влаги",
    description: "Уникальное сочетание природного рисунка дерева и стопроцентной влагостойкости минеральной основы. Не рассыхается, не гниет, не поддерживает горение. Идеально для ванных комнат, спа-салонов и веранд.",
    badge: "Eco Series",
    priceFrom: 3200,
    textureCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGn_wgKFpcp2sVi4-jN3NflFw7-iYd22REz6gg53cNmZVMlTyw-mVJc7XULAnAwxpobEJ4b1f6pWxyjGogPBoBu5fnpromHdr9tt3xxoPT5yQv_kRLdrkfTK46W_wtPl7w-wS9FU2r9_JWDF0BMVudJTbWjPohaPEP4APocUGhLkUkSzdJz0mu6jqiNVJKV2PcS9mDSLhJl_a3rYg2xZinaJNOt2ilY9EWpSYScXSllyNEjuCX-JZ1o172rlMl3l7C_LOQCGmh05tN",
    bannerImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuB27xNCJWRGdh6ZkzUP-ApFUI01Q6shNH8u4qiHxwMawmHdprmPKpaqSFnQLcPIHjuXpczjmmWDyyl7b5yKi6N56O3Rm_lgeNUFrWCbJ62Sb6vJbuSDkuOADtuvhFLI6BxtXhxsx-8bsCGJlxeSGvgB_TTuZi4lfEw4ChiwJqzbX1xIz1_MXig25vFFx84CPCavjiu4CSXoECcBwibm59EUxnb_2GNEp26qH8LUyoeazUK0TkG-Yo2Mrtn5w7Z3dnhwMlHMNH-HxU3C",
    specs: [
      { label: "Толщина листа", value: "3.2 - 4.0 мм" },
      { label: "Плотность", value: "1.40 г/см³" },
      { label: "Влагопоглощение", value: "менее 1.5% (абсолютно гидрофобно)" },
      { label: "Класс горючести", value: "Г1" },
      { label: "Срок службы", value: "более 25 лет на фасаде" }
    ],
    textures: [
      {
        id: "classic-oak",
        name: "Королевский Дуб",
        imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGn_wgKFpcp2sVi4-jN3NflFw7-iYd22REz6gg53cNmZVMlTyw-mVJc7XULAnAwxpobEJ4b1f6pWxyjGogPBoBu5fnpromHdr9tt3xxoPT5yQv_kRLdrkfTK46W_wtPl7w-wS9FU2r9_JWDF0BMVudJTbWjPohaPEP4APocUGhLkUkSzdJz0mu6jqiNVJKV2PcS9mDSLhJl_a3rYg2xZinaJNOt2ilY9EWpSYScXSllyNEjuCX-JZ1o172rlMl3l7C_LOQCGmh05tN",
        description: "Древесный структурный спил с детальной отрисовкой волокон и сучков."
      }
    ],
    items: [
      {
        id: "wd-11",
        name: "Nordic Oak WD-11",
        price: 3200,
        size: "600х1200 мм",
        imgUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        desc: "Светлая выбеленная текстура скандинавского дуба. Визуально расширяет небольшие акцентные стены, сливаясь с эко-материалами."
      },
      {
        id: "wd-05",
        name: "Walnut Royal WD-05",
        price: 3450,
        size: "600х1200 мм",
        imgUrl: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80",
        desc: "Глубокий шоколадно-ореховый узор с выразительной текстурной игрой годовых колец. Отличное премиальное решение для кабинетов и спа."
      }
    ]
  },
  {
    id: "slate",
    title: "SLATE ROCK",
    titleRu: "Благородный сланец",
    subtitle: "Чешуйчатая объемная скальная порода со сверхвысоким 3D-рельефом",
    description: "Многоярусный, брутальный рельеф колотого сланца с его естественной слоистой структурой. Уникальная глубина графики создает потрясающую игру теней при акцентной боковой подсветке стен.",
    badge: "Rock Texture",
    priceFrom: 3800,
    textureCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDp-aErn4CF5CPRIvJfTSJdehuUCzHww4vMTuo70dP6KrkJGVF5ZWXXerkX6ermCOKa7YNodqksZUjskEoVTnSl3-pCrlDUDpL72LgOTbhjKpqK4uEI0UjuDXuxkO5UPp51JkuNQC1QClPsvPqbGrVsRJBPjx0p3_RIa2qNacjqyqhpwNUYHmKCPzVtWT-VMeFlgaDZPijho_W0t4j_OP4VzP7b_RBNoebZsJvb_IzwqgfupIkyBcnFksoqktCIJk_Vx8Iy2rWHNFEI",
    bannerImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDp-aErn4CF5CPRIvJfTSJdehuUCzHww4vMTuo70dP6KrkJGVF5ZWXXerkX6ermCOKa7YNodqksZUjskEoVTnSl3-pCrlDUDpL72LgOTbhjKpqK4uEI0UjuDXuxkO5UPp51JkuNQC1QClPsvPqbGrVsRJBPjx0p3_RIa2qNacjqyqhpwNUYHmKCPzVtWT-VMeFlgaDZPijho_W0t4j_OP4VzP7b_RBNoebZsJvb_IzwqgfupIkyBcnFksoqktCIJk_Vx8Iy2rWHNFEI",
    specs: [
      { label: "Толщина листа", value: "3.8 - 4.5 мм" },
      { label: "Плотность", value: "1.48 г/см³" },
      { label: "Морозостойкость", value: "F150" },
      { label: "Глубина 3D рельефа", value: "до 3.5 мм" },
      { label: "Гибкость r-радиус", value: "возможен изгиб до 15 мм (360°)" }
    ],
    textures: [
      {
        id: "mountain-slate",
        name: "Горный сланец",
        imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDp-aErn4CF5CPRIvJfTSJdehuUCzHww4vMTuo70dP6KrkJGVF5ZWXXerkX6ermCOKa7YNodqksZUjskEoVTnSl3-pCrlDUDpL72LgOTbhjKpqK4uEI0UjuDXuxkO5UPp51JkuNQC1QClPsvPqbGrVsRJBPjx0p3_RIa2qNacjqyqhpwNUYHmKCPzVtWT-VMeFlgaDZPijho_W0t4j_OP4VzP7b_RBNoebZsJvb_IzwqgfupIkyBcnFksoqktCIJk_Vx8Iy2rWHNFEI",
        description: "Каменные пласты с характерными чешуйчатыми разломами и минеральным отливом."
      }
    ],
    items: [
      {
        id: "sl-01",
        name: "Black Slate SL-01",
        price: 3800,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        desc: "Абсолютно черный, брутальный сланец. Напоминает базальтовые скалы Исландии. Создан для роскошных темных интерьеров и монолитных фасадов."
      },
      {
        id: "sl-02",
        name: "Copper Slate SL-02",
        price: 3950,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
        desc: "Благородный медный оттенок на темном графитовом основании. Теплые окисленные пигменты создают на стенах неповторимое художественное панно."
      }
    ]
  },
  {
    id: "granite",
    title: "GRANITE PREMIUM",
    titleRu: "Кавказский Гранит",
    subtitle: "Зернистая монументальная текстура гранитно-кварцевого конгломерата",
    description: "Холодная, сдержанная роскошь отшлифованного гранита. Уникальная технология флокирования и термического напыления мраморно-кварцевой крошки передает фирменную искристую зернистость векового гранита.",
    badge: "Premium Series",
    priceFrom: 4200,
    textureCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO2m5PyP4I6G7afPvRaWNgR_ecg95FO6sFzkrdyBKk4fCSWIO2FlTKkwmsoUn-apuJoBHwx84dKz_iQahFg-Xr2bVSkKxUgmaIoOQso3CecWVb0IFuvkTj31-zrTb8NIrjlKJVDlSpRDbvpWMx_MIUl0mxyRDQZoPC7bTOOnQAgIgTezt1ODRNgDDAKmVK_mpbBKEMf8nwRVY9zfMTtCVl97KxsoEomzP5VuHrg5AqzsyJrWKsH1mzws-ifsHThNHhEXOlVn8uMUnm",
    bannerImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDp-aErn4CF5CPRIvJfTSJdehuUCzHww4vMTuo70dP6KrkJGVF5ZWXXerkX6ermCOKa7YNodqksZUjskEoVTnSl3-pCrlDUDpL72LgOTbhjKpqK4uEI0UjuDXuxkO5UPp51JkuNQC1QClPsvPqbGrVsRJBPjx0p3_RIa2qNacjqyqhpwNUYHmKCPzVtWT-VMeFlgaDZPijho_W0t4j_OP4VzP7b_RBNoebZsJvb_IzwqgfupIkyBcnFksoqktCIJk_Vx8Iy2rWHNFEI",
    specs: [
      { label: "Толщина листа", value: "4.0 - 4.8 мм" },
      { label: "Плотность", value: "1.52 г/см³" },
      { label: "Твердость по Моосу", value: "7 (сверхпрочный кварц)" },
      { label: "Класс горючести", value: "НГ (негорючий по запросу / Г1 стандарт)" },
      { label: "Температурная стойкость", value: "до +140°C" }
    ],
    textures: [
      {
        id: "granite-grain",
        name: "Гранитная крошка",
        imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO2m5PyP4I6G7afPvRaWNgR_ecg95FO6sFzkrdyBKk4fCSWIO2FlTKkwmsoUn-apuJoBHwx84dKz_iQahFg-Xr2bVSkKxUgmaIoOQso3CecWVb0IFuvkTj31-zrTb8NIrjlKJVDlSpRDbvpWMx_MIUl0mxyRDQZoPC7bTOOnQAgIgTezt1ODRNgDDAKmVK_mpbBKEMf8nwRVY9zfMTtCVl97KxsoEomzP5VuHrg5AqzsyJrWKsH1mzws-ifsHThNHhEXOlVn8uMUnm",
        description: "Фракционный зернистый рисунок классического мелкозернистого магматического пласта."
      }
    ],
    items: [
      {
        id: "gr-50",
        name: "Bianco Sardo GR-50",
        price: 4200,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1628592102751-ba83b02d44d7?auto=format&fit=crop&w=1200&q=80",
        desc: "Классический серый гранит с точками графитового напыления. Безупречно вписывается в общественные пространства высокого класса и цоколи фасадов."
      },
      {
        id: "gr-90",
        name: "Obsidian Night GR-90",
        price: 4500,
        size: "1200х2400 мм",
        imgUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=80",
        desc: "Абсолютно черный мерцающий кварцевый конгломерат с золотыми и кристаллическими вкраплениями. Неповторимая игра света под лучами солнца."
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "villa-sochi",
    title: "Резиденция «Панорама»",
    subtitle: "Сочи • Облицовка фасада 420 кв.м",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCSYBAjU36xQIKpzHp2z-Uqp4uZBa4qe7KD2a7f-IZVPNL_T4hmxLIrqNyJowNh_2vjB53LKY7SwE3wYMMmulWiQbN4RxQaWQo3Wo4fXCuvM9zRkc8d1KAB09eM7zfc_r83wd4BLo8DkNdMC4_WvLhZ3_YPy1lRareGEdwUYlJS9_ZHTXlj9qbNKwfpDtUWzOfCHQgMgS0x9U9czCYqLdwHLSCsoPqSXmvkEQXd7UO8olM3nY9Ev1n7P4OitVpZsQtu65FeHlqOOR_",
    category: "Facade",
    categoryRu: "Фасады зданий",
    tags: ["Травертин Римский", "Экстерьер", "УФ-защита", "2025"]
  },
  {
    id: "kitchen-loft",
    title: "Апартаменты в ЖК «Пресня»",
    subtitle: "Москва • Дизайнерская кухня и гостиная",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfNLRIqeMfg9vduRPTjY7TmMw9iwk9ZZGsan3gqKABFnq6alHQJwclZiqA8fwfe8Gl-k858xrx6nTtWbIyWflkKK6VCCRgrQ26O2VmoI8mpr_k7Ok62GNIAwaBCks_K6nqq0YE5VdAX9mtN2bcvmWDPRkVDoIrDgBIbCSNNdQfDgGum2f_OVj-HM0mK8hdH3cvclOT4X8X9OfFr3jvnnIuKUTu2VTd2m0uQseZKtP6lCqho9fcir5BNKZPz_i0dZDOvU5aZmDKMtlv",
    category: "Interior",
    categoryRu: "Интерьеры лофт",
    tags: ["Индустриальный бетон GG-02", "Кухонная зона", "Теплостойкость", "2026"]
  },
  {
    id: "lobby-centre",
    title: "Бизнес-центр «Aura Plaza»",
    subtitle: "Санкт-Петербург • Лобби и зона ресепшн",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDh6ViRY6aZMoWTED1kIkBu0-2XsmTZnS1nqWaVKL96DMhprpESH6Sw0MdUJkJVRUfwSnrvgxG8T_6jBZZu02QnRRv6Ojy9SdvKtqGxVsM8AGtMDnN9oHj0zQQ5YOpdvGxFMohnY_0z8aLI4XHBBDfKiCfCsR065SQqLwtrKQSKJQyoTnPvvPwQte6nSolzSv8VlGhbZgZnlxe_WP2dB6T-EB8pr--88mAKTQSzVj3bBTjtbw-fLXq-prlQpOF-mMdNZTOOwRvhWXz2",
    category: "Commercial",
    categoryRu: "Коммерческие лобби",
    tags: ["Благородный сланец SL-01", "Ресепшн", "Монтаж на колонны", "2026"]
  }
];

export const ADVANTAGES = [
  {
    title: "Экологичность 100%",
    desc: "Изготовлено на основе натуральной кварцево-мраморной крошки и гибких акриловых связующих. Не выделяет токсинов, безопасно для здоровья."
  },
  {
    title: "Влагостойкость и Гидрофобность",
    desc: "Коэффициент водопоглощения менее 1.5%. Наш холст абсолютно не боится прямого попадания воды, пара и грибковых микровеществ."
  },
  {
    title: "Ультралегкий вес холста",
    desc: "Всего 3.5 - 4.5 кг на квадратный метр! Идеален для реставрации ветхих фасадов зданий и облицовки легких полых перегородок из ГКЛ."
  },
  {
    title: "Сверхгибкость 360°",
    desc: "Принимает сложнейшие радиусные формы без нагрева монтажным феном. Облицовывайте круглые колонны, арочные проемы и углы."
  },
  {
    title: "УФ-Защита и Термостойкость",
    desc: "Стойкие неорганические пигменты не выгорают десятилетиями под прямыми лучами солнца. Справляется с температурами от -45°C до +120°C."
  },
  {
    title: "Пожарная безопасность Г1 / НГ",
    desc: "Не поддерживает самостоятельного горения и плавится без выделения едких газов. Соответствует нормам эксплуатации для всех помещений."
  }
];
