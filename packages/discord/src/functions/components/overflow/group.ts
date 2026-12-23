import { MenuActionItemBuilder, OverflowMenuGroupBuilder } from "discord.js";

export function createOverflowGroup(label: string, ...components: MenuActionItemBuilder[]): OverflowMenuGroupBuilder
export function createOverflowGroup(...components: MenuActionItemBuilder[]): OverflowMenuGroupBuilder
export function createOverflowGroup(a: string | MenuActionItemBuilder, ...b: MenuActionItemBuilder[]): OverflowMenuGroupBuilder {
    const builder = new OverflowMenuGroupBuilder();
    if (typeof a === "string"){
        builder.setLabel(a)
        builder.addComponents(...b);
    } else {
        builder.addComponents(a, ...b);
    }
    return builder;
}