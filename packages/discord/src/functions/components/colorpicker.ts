import { ColorPickerBuilder } from "discord.js";

export interface CreateColorPickerData {
    id?: number;
    customId: string;
    required?: boolean;
    default?: number;
}
export function createColorPicker(customId: string): ColorPickerBuilder
export function createColorPicker(data: CreateColorPickerData): ColorPickerBuilder
export function createColorPicker(a: string | CreateColorPickerData){
    return new ColorPickerBuilder(
        typeof a === "string" 
        ? { custom_id: a }
        : {
            custom_id: a.customId,
            id: a.id,
            default: a.default,
            required: a.required
        }
    )
}