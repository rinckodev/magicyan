import { OverflowMenuBuilder, OverflowMenuGroupBuilder } from "discord.js";

export function createOverflowMenu(...groups: OverflowMenuGroupBuilder[]): OverflowMenuBuilder
export function createOverflowMenu(id: number, ...groups: OverflowMenuGroupBuilder[]): OverflowMenuBuilder
export function createOverflowMenu(a: number | OverflowMenuGroupBuilder, ...b: OverflowMenuGroupBuilder[]): OverflowMenuBuilder {
    const builder = new OverflowMenuBuilder();
    if (typeof a == "number"){
        builder.setId(a);
        builder.addGroups(...b)
    } else {
        builder.addGroups(a, ...b)
    }
    return builder;
}

