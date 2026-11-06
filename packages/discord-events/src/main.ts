import { type Client } from "discord.js";
import { extendedChannelDelete, type ExtendedChannelDeleteEvent } from "./events/channels/extendedChannelDelete.js";
import { guildMemberConnect, type GuildMemberConnectEvent } from "./events/members/guildMemberConnect.js";
import { guildMemberDisconnect, type GuildMemberDisconnectEvent } from "./events/members/guildMemberDisconnect.js";
import { guildMemberMoved, type GuildMemberMovedEvent } from "./events/members/guildMemberMoved.js";
import { guildMemberTimeoutAdd, type GuildMemberTimeoutAddEvent } from "./events/members/guildMemberTimeoutAdd.js";
import { guildMemberTimeoutRemove, type GuildMemberTimeoutRemoveEvent } from "./events/members/guildMemberTimeoutRemove.js";
import { webhookMessageCreate, type WebhookMessageCreate } from "./events/messages/webhookMessageCreate.js";
import { extendedRoleCreate, type ExtendedRoleCreateEvent } from "./events/roles/extendedRoleCreate.js";
import { extendedRoleDelete, type ExtendedRoleDeleteEvent } from "./events/roles/extendedRoleDelete.js";
import { extendedRoleUpdate, type ExtendedRoleUpdateEvent } from "./events/roles/extendedRoleUpdate.js";
import { userBanAdd, type UserBanAddEvent } from "./events/users/userBanAdd.js";
import { userBanRemove, type UserBanRemoveEvent } from "./events/users/userBanRemove.js";
import { userKick, type UserKickEvent } from "./events/users/userKick.js";

export function initDiscordEvents(client: Client){
    client.on("guildAuditLogEntryCreate", function(...args){
        extendedRoleCreate(args);
        userBanAdd(args);
        userBanRemove(args);
        userKick(args);
        guildMemberTimeoutAdd(args);
        guildMemberTimeoutRemove(args);
    });
    
    client.on("roleDelete", function(role){
        extendedRoleDelete(role);
    });

    client.on("roleUpdate", function(oldRole, newRole){
        extendedRoleUpdate(oldRole, newRole);
    });

    client.on("channelDelete", function(channel){
        extendedChannelDelete(channel);
    });

    client.on("voiceStateUpdate", function(oldState, newState){
        guildMemberConnect(oldState, newState);
        guildMemberDisconnect(oldState, newState);
        guildMemberMoved(oldState, newState);
    });

    client.on("messageCreate", function(message){
        webhookMessageCreate(message);
    });
}
export interface MagicyanDiscordEvents {
    extendedRoleCreate: ExtendedRoleCreateEvent;
    extendedRoleDelete: ExtendedRoleDeleteEvent; 
    extendedRoleUpdate: ExtendedRoleUpdateEvent;

    extendedChannelDelete: ExtendedChannelDeleteEvent;

    guildChannelDelete: ExtendedChannelDeleteEvent;

    guildMemberConnect: GuildMemberConnectEvent;
    guildMemberDisconnect: GuildMemberDisconnectEvent;
    guildMemberMoved: GuildMemberMovedEvent;
    
    guildMemberTimeoutAdd: GuildMemberTimeoutAddEvent;
    guildMemberTimeoutRemove: GuildMemberTimeoutRemoveEvent;

    webhookMessageCreate: WebhookMessageCreate;
    
    userBanAdd: UserBanAddEvent;
    userBanRemove: UserBanRemoveEvent;
    userKick: UserKickEvent;
}

declare module "discord.js" {
	interface ClientEvents extends MagicyanDiscordEvents {}
}