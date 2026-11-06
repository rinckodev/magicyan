import type { MushLeaderboardItem } from "./base.js";

export interface MushBedwarsLeaderboardItem extends MushLeaderboardItem {
    game: "bedwars",
    "bedwars:level": number,
    "bedwars:wins": number,
    "bedwars:kills": number,
    "bedwars:final_kills": number
}