import { CollapsibleBuilder, CollapsibleItemBuilder, type CollapsibleItemComponentBuilder } from "discord.js";

export function createCollapsible(...items: CollapsibleItemBuilder[]){
    return new CollapsibleBuilder().addItems(...items);
}

export interface CreateCollapsibleData {
    label: string;
    description?: string;
    expanded?: boolean;
}

export function createCollapsibleItem(data: CreateCollapsibleData, ...components: CollapsibleItemComponentBuilder[]): CollapsibleItemBuilder
export function createCollapsibleItem(label: string, ...components: CollapsibleItemComponentBuilder[]): CollapsibleItemBuilder
export function createCollapsibleItem(label: string, description: string, ...components: CollapsibleItemComponentBuilder[]): CollapsibleItemBuilder
export function createCollapsibleItem(label: string, description: string, expanded: boolean, ...components: CollapsibleItemComponentBuilder[]): CollapsibleItemBuilder
export function createCollapsibleItem(
    a?: CreateCollapsibleData | string | CollapsibleItemComponentBuilder,
    b?: string | CollapsibleItemComponentBuilder,
    c?: boolean | CollapsibleItemComponentBuilder,
    ...d: CollapsibleItemComponentBuilder[]
): CollapsibleItemBuilder {
    const builder = new CollapsibleItemBuilder();
    const components: CollapsibleItemComponentBuilder[] = [];

    if (typeof a === "string") {
        builder.setLabel(a);
    } else if (a && "label" in a) {
        builder.setLabel(a.label);
        if (a.description !== undefined) builder.setDescription(a.description);
        if (a.expanded !== undefined) builder.setExpanded(a.expanded);
    } else if (a) {
        components.push(a);
    }

    if (typeof b === "string") builder.setDescription(b);
    else if (b) components.push(b);

    if (typeof c === "boolean") builder.setExpanded(c);
    else if (c) components.push(c);

    components.push(...d);

    return builder.spliceComponents(0, 0, ...components);
}

