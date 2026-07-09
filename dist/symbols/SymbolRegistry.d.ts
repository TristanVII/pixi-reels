import { ReelSymbol } from './ReelSymbol.js';
/**
 * Registry that maps symbolIds to their constructors and options.
 *
 * Used by the builder and SymbolFactory to create symbols on demand.
 */
export declare class SymbolRegistry {
    private _entries;
    /**
     * Register a symbol type.
     *
     * ```ts
     * registry.register('cherry', SpriteSymbol, { textures: { cherry: tex } });
     * ```
     */
    register<T extends ReelSymbol>(symbolId: string, SymbolClass: new (options: any) => T, options: T extends {
        constructor: (options: infer O) => any;
    } ? O : any): void;
    /** Create a new symbol instance for the given symbolId. */
    create(symbolId: string): ReelSymbol;
    has(symbolId: string): boolean;
    get symbolIds(): string[];
    get size(): number;
}
//# sourceMappingURL=SymbolRegistry.d.ts.map