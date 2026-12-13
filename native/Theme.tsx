import React,{createContext,useContext,useEffect,useMemo,useState,type ReactNode} from 'react';
import {AccessibilityInfo,AppState} from 'react-native';
import {nativeTokens as T} from './coreTokens';
export type Appearance=keyof typeof T.appearance;
export type Bezel=keyof typeof T.materials.bezel;
export type Face=keyof typeof T.materials.buttonFace;
export type Led=keyof typeof T.materials.led;
export type Production=keyof typeof T.motion.profiles;
export interface NativeTheme {appearance:Appearance;bezel:Bezel;buttonFace:Face;plate:keyof typeof T.materials.plate;led:Led;surface:keyof typeof T.surface;typography:'classic'|'theatrical'|'broadcast'|'modern';production:Production;motion:boolean;glow:boolean;sound:boolean;haptics:boolean;lighting:boolean}
export type ThemeLayer=Partial<NativeTheme>;
export interface Preferences {reducedMotion?:boolean;sound?:boolean;haptics?:boolean;lighting?:boolean}
const enums={appearance:T.appearance,bezel:T.materials.bezel,buttonFace:T.materials.buttonFace,plate:T.materials.plate,led:T.materials.led,surface:T.surface,typography:{classic:1,theatrical:1,broadcast:1,modern:1},production:T.motion.profiles};
const flags=['motion','glow','sound','haptics','lighting'];
export function validateNativeTheme(layer:ThemeLayer={}):ThemeLayer{if(!layer||typeof layer!=='object'||Array.isArray(layer))throw Error('Invalid theme');for(const [k,v] of Object.entries(layer)){if(Object.prototype.hasOwnProperty.call(enums,k)){if(typeof v!=='string'||!Object.prototype.hasOwnProperty.call(enums[k as keyof typeof enums],v))throw Error('Invalid '+k)}else if(!flags.includes(k)||typeof v!=='boolean')throw Error('Invalid '+k)}return {...layer}}
export function resolveNativeTheme(app:ThemeLayer={},screen:ThemeLayer={},component:ThemeLayer={},p:Preferences={}):Readonly<NativeTheme>{const t={...T.defaults,...validateNativeTheme(app),...validateNativeTheme(screen),...validateNativeTheme(component)} as NativeTheme;const motion=t.motion&&!p.reducedMotion;return Object.freeze({...t,motion,glow:t.glow&&motion,sound:t.sound&&p.sound!==false,haptics:t.haptics&&p.haptics!==false,lighting:t.lighting&&p.lighting!==false})}
const Context=createContext(resolveNativeTheme({}, {}, {}, {reducedMotion:true}));
export function useBWTheme(){return useContext(Context)}
export function BWThemeProvider({app={},screen={},preferences={},children}:{app?:ThemeLayer;screen?:ThemeLayer;preferences?:Preferences;children:ReactNode}){const [reduced,setReduced]=useState(true),[active,setActive]=useState(AppState.currentState==='active');useEffect(()=>{let live=true;AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(live)setReduced(v)}).catch(()=>{});const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduced),state=AppState.addEventListener('change',s=>setActive(s==='active'));return()=>{live=false;sub.remove();state.remove()}},[]);const theme=useMemo(()=>resolveNativeTheme(app,screen,{}, {...preferences,reducedMotion:reduced||!active||!!preferences.reducedMotion,sound:active&&preferences.sound!==false,haptics:active&&preferences.haptics!==false}),[app,screen,preferences,reduced,active]);return <Context.Provider value={theme}>{children}</Context.Provider>}
export function nativePalette(t:Readonly<NativeTheme>){const s=T.surface[t.surface],finish=T.materials.semanticFinish[t.bezel];return{...s,...finish,border:T.appearance[t.appearance].border,radius:T.geometry.radius.medium,focus:T.feedback.focus,error:T.feedback.error,success:T.feedback.success}}
