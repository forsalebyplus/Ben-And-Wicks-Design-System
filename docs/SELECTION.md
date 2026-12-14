# Selection controls — v1.27 candidate
First-class checkbox, radio, switch, checkbox group, radio group and choice fieldset. Existing basic form CSS and approved mechanical button remain unchanged. Load web/selection.css and import web/selection.js over HTTP. See selection.html for live indicator matrix, visual controls, states, groups, validation and copyable examples.

## Visual contract
Independent bezel (gold, chrome, nickel, rose, bronze), appearance (mechanical, lowProfile, minimal), surface (smoked, porcelain, black, ivory), optional six-digit faceColor, indicatorColor and selectedFaceColor, 20–48px art within minimum 48px target, labelPlacement left/right, motion. Selection indicators: checkbox check/solid/x/dot/bar/contrast/ring/custom; radio dot/solid/ring/glow/gem/contrast/custom; switch solid/check/x/dot/contrast/custom. Custom renderIndicator receives current kind, checked and indeterminate; return a DOM Node, never untrusted HTML. Decorative art is hidden from AT. X means selected, not necessarily false. Mixed state is reserved for checkbox and always uses a bar regardless of selected indicator. Color alone should not carry meaning; contrast variant still has native checked semantics but applications should add visible textual state if users cannot distinguish colors. Check contrast for custom combinations. Native input handles keyboard and submission. Standalone radio use group for exclusive selection; group reconciles visual states. Checkbox mixed click selects true. Disabled/loading blocks interaction; readonly is focusable with click prevented. Native inputs have no true readonly for checkboxes/radios; use provided behavior; groups support disabled fieldsets. Required for individual checkbox/radio group uses browser semantics. Programmatic form reset should be followed by update/setValue by application; no hidden authoritative state. Callback receives user intent immediately; update allows external reconciliation. No audio/haptic side effects.

## API
```js
import {createCheckbox,createRadio,createSwitch,createCheckboxGroup,createRadioGroup,createChoiceFieldset} from './web/selection.js';
const c=createCheckbox({label:'Captions',checked:true,indicator:'check',indicatorColor:'#FFFFFF',faceColor:'#141217',bezel:'nickel',onChange:saveCaptions});
mount.append(c.element);
c.update({indicator:'solid',checked:false});
const r=createRadioGroup({label:'Difficulty',items:[{id:'casual',label:'Casual'},{id:'expert',label:'Expert'}],value:'casual',indicator:'ring',onChange:setDifficulty});
mount.append(r.element);
const group=createCheckboxGroup({items:[{id:'sound',label:'Sound'},{id:'captions',label:'Captions'}],max:2,value:['captions'],onChange:save});
mount.append(group.element);
const sw=createSwitch({label:'Motion',checked:true,onChange:setMotion});
mount.append(sw.element);
const field=createChoiceFieldset({label:'Required options',description:'Choose an option',error:'Select one'});
field.body.append(c.element);mount.append(field.element);field.update({error:''});
```
Control returns element,input,update,getValue (checked/indeterminate). Groups return element,setValue,getValue,updateVisual,updateGroup. Fieldset returns element,body,update. Group items require unique IDs. Use native names for form data, unique names across groups. Error/description IDs linked. Use label plus visible status if custom marks are ambiguous.

## Native
Native selection candidates in native/Selection.tsx: BWCheckbox, BWRadio, BWSwitch, BWRadioGroup, BWCheckboxGroup, BWChoiceFieldset; render NativeSelectionDemo in isolated dev route. Native Pressable semantics, mixed accessibility state, inherited core theme, custom ReactNode indicator. Visual approximation, not native input form submission or pixel parity. Device, keyboard/TV and screen reader tests required.

## Validation
Run node tools/test_selection.mjs and python tools/test_selection.py; browser and native testing are separate gates. Broader form audit remains open: numeric stepper, formatted/masked input, tags, selectable cards, dual range, rating, datetime, rich text/crop/signature and form orchestration. Do not mark these implemented by this collection.
