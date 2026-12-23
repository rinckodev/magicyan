import { MenuActionItemBuilder, MenuActionItemStyle, type ComponentEmojiResolvable } from "discord.js";

export interface CreateMenuActionItemData {
    id?: number;
    customId?: string;
    label: string;
    style?: MenuActionItemStyle
    description?: string;
    url?: string;
    emoji?: ComponentEmojiResolvable;
    disabled?: boolean;
}
export function createMenuActionItem(data: CreateMenuActionItemData): MenuActionItemBuilder {
    const style = !data.style && data.url
        ? MenuActionItemStyle.Link
        : data.style ?? MenuActionItemStyle.Default;

    const builder = new MenuActionItemBuilder({
        id: data.id,
        custom_id: data.customId,
        label: data.label,
        description: data.description,
        disabled: data.disabled
    });
    builder.setStyle(style);
    if (style == MenuActionItemStyle.Link && data.url){
        builder.setURL(data.url)
    }
    if (data.emoji){
        builder.setEmoji(typeof data.emoji == "string" 
            ? { name: data.emoji }
            : data.emoji
        )
    }
    return builder;
}