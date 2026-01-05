export type OutcomeDirection = "UP" | "DOWN";

export interface Round {
  id: number;
  beforeImage: string;
  afterImage: string;
  outcomeDirection: OutcomeDirection;
}

export const rounds: Round[] = [
  {
    id: 1,
    beforeImage: "/rounds/round1_before.svg",
    afterImage: "/rounds/round1_after.svg",
    outcomeDirection: "UP",
  },
  {
    id: 2,
    beforeImage: "/rounds/round2_before.svg",
    afterImage: "/rounds/round2_after.svg",
    outcomeDirection: "DOWN",
  },
  {
    id: 3,
    beforeImage: "/rounds/round3_before.svg",
    afterImage: "/rounds/round3_after.svg",
    outcomeDirection: "UP",
  },
  {
    id: 4,
    beforeImage: "/rounds/round4_before.svg",
    afterImage: "/rounds/round4_after.svg",
    outcomeDirection: "UP",
  },
  {
    id: 5,
    beforeImage: "/rounds/round5_before.svg",
    afterImage: "/rounds/round5_after.svg",
    outcomeDirection: "DOWN",
  },
  {
    id: 6,
    beforeImage: "/rounds/round6_before.svg",
    afterImage: "/rounds/round6_after.svg",
    outcomeDirection: "UP",
  },
  {
    id: 7,
    beforeImage: "/rounds/round7_before.svg",
    afterImage: "/rounds/round7_after.svg",
    outcomeDirection: "DOWN",
  },
  {
    id: 8,
    beforeImage: "/rounds/round8_before.svg",
    afterImage: "/rounds/round8_after.svg",
    outcomeDirection: "UP",
  },
  {
    id: 9,
    beforeImage: "/rounds/round9_before.svg",
    afterImage: "/rounds/round9_after.svg",
    outcomeDirection: "DOWN",
  },
  {
    id: 10,
    beforeImage: "/rounds/round10_before.svg",
    afterImage: "/rounds/round10_after.svg",
    outcomeDirection: "UP",
  },
];
