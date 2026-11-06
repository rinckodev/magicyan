import type { StrOr } from "../types/utils.js";
import type { CssColors } from "../types/colors.js";

export function blur(amount: number): string {
    return `blur(${amount}px)`;
}

export function opacity(percentage: number): string {
    return `opacity(${percentage}%)`;
}

export function hueRotate(deg: number): string {
    return `hue-rotate(${deg}deg)`;
}

export function sepia(percentage: number): string {
    return `sepia(${percentage}%)`;
}

export function brightness(percentage: number): string {
    return `brightness(${percentage}%)`;
}

export function contrast(percentage: number): string {
    return `contrast(${percentage}%)`;
}

export function invert(percentage: number): string {
    return `invert(${percentage}%)`;
}

export function grayscale(percentage: number): string {
    return `grayscale(${percentage}%)`;
}

export function dropShadow(x: number, y: number, blur: number, color: StrOr<CssColors> = "black"): string {
    return `drop-shadow(${x}px ${y}px ${blur}px ${color})`;
}