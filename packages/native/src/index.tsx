import React from 'react';
import {LedDisplay,type LedDisplayProps} from './LedDisplay';
import {Flipboard,type FlipboardProps} from './Flipboard';
import {AnswerPanel,type AnswerPanelProps} from './AnswerPanel';
import {MechanicalButton,type MechanicalButtonProps} from './MechanicalButton';
export {LedDisplay,Flipboard,AnswerPanel,MechanicalButton};
export type {LedDisplayProps,FlipboardProps,AnswerPanelProps,MechanicalButtonProps};
export type {Bezel,LedColor,PlateFace,ButtonFace,ButtonShape} from './model';
export {visualTokens} from './visual-tokens.generated';
// Declarative factory equivalents: return a React element, never a DOM node or imperative mutable handle.
// Invoke inside render; subsequent calls reconcile the same component by React type/key.
export const createLedDisplay=(props:LedDisplayProps={})=><LedDisplay {...props}/>;
export const createFlipboard=(props:FlipboardProps={})=><Flipboard {...props}/>;
export const createAnswerPanel=(props:AnswerPanelProps={})=><AnswerPanel {...props}/>;
export const createButton=(props:MechanicalButtonProps={})=><MechanicalButton {...props}/>;

export {SlideConfirm} from './SlideConfirm';
export type {SlideConfirmProps,SlideConfirmHandle} from './SlideConfirm';
