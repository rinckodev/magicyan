import type { MushLeaderboardItem } from "./base.js";

export interface MushMurderLeaderboardItem extends MushLeaderboardItem {
    game: "murder",
    "murder:wins": number,
    "murder:losses": number
}