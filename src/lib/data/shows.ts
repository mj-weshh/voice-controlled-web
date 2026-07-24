export interface Show {
  id: string;
  title: string;
  match: number;
  description: string;
}

export interface ShowRow {
  id: string;
  label: string;
  items: Show[];
}

// Demo content for the "Smart TV" style dashboard (docs/PROJECT_PLAN.md
// Phase 1/4), matching the imported Voice TV Dashboard design.
export const showRows: ShowRow[] = [
  {
    id: "trending",
    label: "Trending Now",
    items: [
      {
        id: "clay",
        title: "Crash Landing on You",
        match: 98,
        description:
          "A South Korean heiress paraglides into North Korea and falls for the officer who finds her.",
      },
      {
        id: "goblin",
        title: "Goblin",
        match: 95,
        description:
          "An immortal goblin needs to find a human bride to end his cursed immortality.",
      },
      {
        id: "the-glory",
        title: "The Glory",
        match: 97,
        description:
          "A woman devises an elaborate plan to take revenge on her high school bullies.",
      },
      {
        id: "squid-game",
        title: "Squid Game",
        match: 99,
        description:
          "Desperate contestants risk everything in deadly childhood games for a life-changing prize.",
      },
      {
        id: "reply-1988",
        title: "Reply 1988",
        match: 92,
        description:
          "Five childhood friends and their families navigate life in 1980s Seoul.",
      },
    ],
  },
  {
    id: "continue-watching",
    label: "Continue Watching",
    items: [
      {
        id: "squid-game-cw",
        title: "Squid Game",
        match: 99,
        description:
          "Desperate contestants risk everything in deadly childhood games for a life-changing prize.",
      },
      {
        id: "clay-cw",
        title: "Crash Landing on You",
        match: 98,
        description:
          "A South Korean heiress paraglides into North Korea and falls for the officer who finds her.",
      },
      {
        id: "iotnbo",
        title: "It's Okay to Not Be Okay",
        match: 90,
        description:
          "A psychiatric caregiver and a children's book author heal each other's emotional wounds.",
      },
      {
        id: "hometown-cha-cha-cha",
        title: "Hometown Cha-Cha-Cha",
        match: 88,
        description:
          "A big-city dentist relocates to a quirky seaside village and clashes with its handyman.",
      },
    ],
  },
  {
    id: "top-rated",
    label: "Top Rated",
    items: [
      {
        id: "reply-1988-tr",
        title: "Reply 1988",
        match: 96,
        description:
          "Five childhood friends and their families navigate life in 1980s Seoul.",
      },
      {
        id: "goblin-tr",
        title: "Goblin",
        match: 95,
        description:
          "An immortal goblin needs to find a human bride to end his cursed immortality.",
      },
      {
        id: "mr-sunshine",
        title: "Mr. Sunshine",
        match: 93,
        description:
          "A boy who fled to America returns to Korea as a US Marine officer during a turbulent era.",
      },
      {
        id: "the-glory-tr",
        title: "The Glory",
        match: 97,
        description:
          "A woman devises an elaborate plan to take revenge on her high school bullies.",
      },
      {
        id: "vincenzo",
        title: "Vincenzo",
        match: 91,
        description:
          "An Italian-Korean mafia consigliere returns to Korea and gets tangled up with a law firm.",
      },
    ],
  },
];
