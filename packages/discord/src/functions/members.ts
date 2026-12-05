import type { Guild, GuildMember } from "discord.js";

type FindMemberFilter = (member: GuildMember) => boolean;

/** @deprecated */
export function findMember(guild: Guild){
    const cache = guild.members.cache;
    return {
        /** @deprecated */
        byGlobalName(globalName: string, and: FindMemberFilter = () => true){
            return cache.find(member => member.user.globalName == globalName && and(member));
        },
        /** @deprecated */
        byNickname(nickname: string, and: FindMemberFilter = () => true){
            return cache.find(member => member.nickname && member.nickname == nickname && and(member));
        },
        /** @deprecated */
        byUsername(username: string, and: FindMemberFilter = () => true){
            return cache.find(member => member.user.username === username && and(member));
        },
        /** @deprecated */
        byDisplayName(displayName: string, and: FindMemberFilter = () => true){
            return cache.find(member => member.displayName === displayName && and(member));
        },
        /** @deprecated */
        byId(id: string){
            return cache.get(id); 
        },
        /** @deprecated */
        byFilter(filter: FindMemberFilter){
            return cache.find(filter);
        }
    };
}