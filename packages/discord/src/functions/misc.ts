import { DefaultWebSocketManagerOptions } from "discord.js";

/** @deprecated */
export function setMobileStatus(){
    Object.assign(DefaultWebSocketManagerOptions.identifyProperties, {
        browser: "Discord Android"
    });
}