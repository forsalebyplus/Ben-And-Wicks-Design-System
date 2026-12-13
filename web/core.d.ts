export type Appearance = 'mechanical'|'lowProfile'|'minimal';
export type Bezel = 'gold'|'rose'|'chrome'|'bronze'|'nickel';
export type ButtonFace = 'gold'|'emerald'|'ruby'|'sapphire'|'violet';
export type Plate = ButtonFace|'burgundy'|'graphite'|'white'|'black';
export type LED = 'amber'|'ruby'|'emerald'|'sapphire'|'ice'|'violet';
export type Typography = 'classic'|'theatrical'|'broadcast'|'modern';
export type Production = 'utility'|'polished'|'broadcast'|'showtime';
export interface Theme {appearance:Appearance;bezel:Bezel;buttonFace:ButtonFace;plate:Plate;led:LED;surface:'smoked'|'porcelain';typography:Typography;production:Production;glow:boolean;motion:boolean;sound:boolean;haptics:boolean;lighting:boolean;}
export type ThemeLayer = Partial<Theme>;
export type ResolvedTheme = Readonly<Theme>;
export interface Preferences {reducedMotion?:boolean;sound?:boolean;haptics?:boolean;lighting?:boolean;}
export declare const TOKENS:Readonly<Record<string,unknown>>;
export declare function validateTheme(layer?:ThemeLayer):ThemeLayer;
export declare function resolveTheme(app?:ThemeLayer,screen?:ThemeLayer,component?:ThemeLayer,preferences?:Preferences):ResolvedTheme;
export declare function productionOptions(theme:ResolvedTheme):{profile:Production;reducedMotion:boolean;sound:boolean;haptics:boolean;overrides:{lighting:boolean}};
export declare function buttonProps(theme:ResolvedTheme):{face:ButtonFace;bezel:Bezel;glow:boolean};
export declare function ledProps(theme:ResolvedTheme):{color:LED;bezel:Bezel};
export declare function materialProps(theme:ResolvedTheme):{bezel:Bezel;face:Plate};
export declare function themeVariables(theme:ResolvedTheme):Record<string,string>;
export declare function applyTheme(root:HTMLElement,theme:ResolvedTheme):ResolvedTheme;
export declare function applyDataTheme(root:HTMLElement,theme:ResolvedTheme):void;
export declare function applyFormTheme(root:HTMLElement,theme:ResolvedTheme):void;
export declare function exportTheme(layer:ThemeLayer):string;
