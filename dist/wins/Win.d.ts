import { SymbolPosition, Win } from '../config/types.js';
export type { Win, SymbolPosition };
/** Return a new array sorted by `value` descending (non-mutating). Missing values sort as 0. */
export declare function sortByValueDesc<T extends {
    value?: number;
}>(wins: readonly T[]): T[];
//# sourceMappingURL=Win.d.ts.map