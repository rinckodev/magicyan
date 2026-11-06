import { notOkResult } from "../../helpers/result.js";
import { convertKeysToCamelCase } from "../../helpers/format.js";
import { RouteBases } from "../../index.js";
import type { MushLeaderboardGame, MushLeaderboardGameStats, MushLeaderboardItem } from "./base.js";
import type { MushBedwarsLeaderboardItem } from "./bedwars.js";
import type { MushCTFLeaderboardItem } from "./ctf.js";
import type { MushHGLeaderboardItem } from "./hg.js";
import type { MushMurderLeaderboardItem } from "./murder.js";
import type { MushPartyLeaderboardItem } from "./party.js";
import type { MushPvpLeaderboardItem } from "./pvp.js";
import type { MushQuickbuildersLeaderboardItem } from "./quickbuilders.js";
import type { MushSkywarsLeaderboardItem } from "./skywars.js";
import _ from "lodash";
import type { FetchResult } from "../../utils.js";

export type MushLeaderboard<T extends MushLeaderboardGame> = {
    bedwars: MushBedwarsLeaderboardItem[];
    skywars: MushSkywarsLeaderboardItem[];
    pvp: MushPvpLeaderboardItem[];
    party: MushPartyLeaderboardItem[];
    ctf: MushCTFLeaderboardItem[];
    hg: MushHGLeaderboardItem[];
    murder: MushMurderLeaderboardItem[];
    quickbuilders: MushQuickbuildersLeaderboardItem[]
}[T];

export type FetchMushLeaderboardResult<T extends MushLeaderboardGame> = FetchResult<
    MushLeaderboard<T>
>;

export async function fetchMushLeaderboard
<T extends MushLeaderboardGame>(game: T): Promise<FetchMushLeaderboardResult<T>> 
{
    const url = `${RouteBases.mush}/leaderboard/${game}`;
    const response = await fetch(url);
    if (!response.ok) return notOkResult(response);

    const { records } = await response.json() as { records: MushLeaderboard<T> };

    const data = records.map((raw: any) => ({
        account: convertKeysToCamelCase(raw.account),
        avatarURL: raw.avatar_url,
        color: raw.color,
        position: raw.pos,
        game,
        get: implementMethod(game),
        ..._.omit(raw, ["account", "avatar_url", "color", "pos"])
    }) as MushLeaderboardItem) as MushLeaderboard<T>;

    return { success: true, data }
}

function implementMethod(game: MushLeaderboardGame){
    const key: string = game === "skywars" ? "skywars_r1" :
    game === "hg" ? "hungergames" : game;

    return function getStats(this: any, stats: MushLeaderboardGameStats){
        return this[`${key}:${stats}`] ?? -1;
    }
}