# Navigation and feedback — v1.11 candidate

Use `.bw-shell[data-appearance=mechanical|lowProfile|minimal]` and web/navigation.css. These treatments change border depth, shadow and surface only; game-specific artwork is untouched.

```js
import {createTabs,createConfirmDialog,createToastRegion,createProgress,createActionPopover} from './web/navigation.js';
const tabs=createTabs({items:[{id:'lobby',label:'Lobby',content:'Room setup'}]});
mount.append(tabs.element);
const dialog=createConfirmDialog({title:'End round?',onResult:confirmed=>{ /* caller owns actions */ }});
mount.append(dialog.element);
dialog.open();
```

Tabs have roving focus, arrow/Home/End keyboard activation and associated panels. Confirmation uses native dialog modality, Escape cancellation, safe initial focus and focus restoration; application owns the confirmation side effect. Notifications use a polite status region and explicit dismiss (no auto-timeout). Progress has accessible numeric values. Contextual action popover uses ordinary buttons, Escape and focus-out closure, not ARIA menu semantics. Demo does not route, change gameplay, copy codes or issue network calls. Additional navigation bars, sidebars, bottom sheets, tooltip positioning, notification queue policy and complete native/TV focus management remain outstanding. Device/browser/assistive-technology tests required; appearance variants currently scoped to this collection, not the entire library.
