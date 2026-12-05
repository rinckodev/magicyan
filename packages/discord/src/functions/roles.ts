import type { Guild, Role } from "discord.js";

type FindRoleFilter = (role: Role) => boolean;

/**
 * 
 * @param guild Discord guild
 * 
 * ```ts
 * const memberRole = findRole(guild).byName("Member");
 * const adminRole = findRole(guild).byHexColor("#ff5454");
 * const leaderRole = findRole(guild).byId("537818031728885771");
 * ```
 * 
 * @deprecated
 */
export function findRole(guild: Guild){
    return {
        /** @deprecated  */
        byColor(color: number, and: FindRoleFilter = () => true){
            return guild.roles.cache.find(role => role.color == color && and(role));
        },
        /** @deprecated  */
        byHexColor(hexColor: string, and: FindRoleFilter = () => true){
            return guild.roles.cache.find(role => role.hexColor == hexColor && and(role));
        },
        /** @deprecated  */
        byName(name: string, and: FindRoleFilter = () => true){
            return guild.roles.cache.find(role => role.name == name && and(role));
        },
        /** @deprecated  */
        byId(id: string){
            return guild.roles.cache.get(id); 
        },
        /** @deprecated  */
        byFilter(filter: FindRoleFilter){
            return guild.roles.cache.find(filter);
        }
    };
}