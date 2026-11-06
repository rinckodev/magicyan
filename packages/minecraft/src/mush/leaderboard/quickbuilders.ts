import type { MushLeaderboardItem } from "./base.js";

export interface MushQuickbuildersLeaderboardItem extends MushLeaderboardItem {
    game: "quickbuilders",
    "quickbuilders:wins": number,
    "quickbuilders:losses": number,
    "quickbuilders:perfect_builds": number,
    "quickbuilders:builds": number
}