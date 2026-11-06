export type FunctionLike = (...args: any[]) => any;
export type CanBeString = string | { toString(): string };
export type Nullable<T> = T | null | undefined;