import { isDefined } from "@magicyan/core";
import { ActionRowBuilder, Attachment, AttachmentBuilder, CollapsibleBuilder, type ContainerBuilder, type ContainerComponentBuilder as DiscordContainerComponentBuilder, FileBuilder, MediaGalleryBuilder, type MessageActionRowComponentBuilder, SectionBuilder, SeparatorBuilder, TextDisplayBuilder } from "discord.js";
import { isAttachment } from "../../guards/attachment.js";
import { isButtonBuilder } from "../../guards/components/button.js";
import { isAnySelectMenuBuilder } from "../../guards/components/selectmenu.js";
import { createMediaGallery } from "./gallery.js";
import { createRow } from "./row.js";
import { createTextDisplay } from "./text.js";

export type MagicComponentData =
    | string
    | Attachment 
    | AttachmentBuilder
    | MessageActionRowComponentBuilder

export type ComponentBuildersData = 
    | TextDisplayBuilder
    | SeparatorBuilder
    | FileBuilder
    | SectionBuilder
    | MediaGalleryBuilder
    | CollapsibleBuilder
    | ActionRowBuilder<MessageActionRowComponentBuilder>;

export type ComponentData =
    | ComponentBuildersData
    | MagicComponentData
    | null
    | undefined
    | boolean;

export type CreateComponentData = ComponentData | ContainerBuilder;

export type ContainerComponentBuilder = 
    | Exclude<DiscordContainerComponentBuilder, ActionRowBuilder>
    | ActionRowBuilder<MessageActionRowComponentBuilder>;

type CreateComponentsReturn<IsContainer> = IsContainer extends true 
    ? ContainerComponentBuilder[]
    : (ContainerComponentBuilder | ContainerBuilder)[];

type CreateComponentsData<IsContainer> = IsContainer extends true 
    ? ComponentData
    : ComponentData | ContainerBuilder;

export function createComponents<
    IsContainer extends boolean = false,
    Data extends CreateComponentsData<IsContainer>[] = CreateComponentsData<IsContainer>[]
>(...data: (Data | Data[])): CreateComponentsReturn<IsContainer> {
    return data.flat()
    .filter(value => isDefined(value) && typeof value !== "boolean")
    .map((component) => {
        if (typeof component === "string") {
            return createTextDisplay(component);
        }
        if (isAnySelectMenuBuilder(component)) {
            return createRow(component)
        }
        if (isButtonBuilder(component)){
            return createRow(component);
        }
        if (isAttachment(component)){
            return createMediaGallery(component);
        }
        return component;
    }) as CreateComponentsReturn<IsContainer>;
}