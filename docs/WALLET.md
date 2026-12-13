# Wallet and rewards — v1.12 candidate

Ben&Wicks uses arcade-style credits, separate from game scores. The visual collection provides original token geometry with configurable denomination, mark, size and finish; illustrative token stacks, available balance, activity history, reward states and achievement progress. Sample denominations and labels are visual candidates, not economy decisions or official physical manufacturing artwork. No cash equivalence, blockchain, NFT, NFC, purchase, transfer, ad, or ledger functionality.

```js
import {createToken,createWalletBalance,createReward,createWalletHistory,createAchievement} from './web/wallet.js';
const balance=createWalletBalance({balance:125});
const reward=createReward({title:'Host appreciation',amount:10,status:'available',onClaim:requestServerClaim});
mount.append(balance.element,reward.element);
// After authoritative backend response, not on button press:
balance.update(serverBalance);
reward.update('claimed');
```

Load web/wallet.css within .bw-wallet. Finishes gold, silver, bronze, nickel, rose. Token stack count only changes illustration; never use it as a balance. Token face text is bounded; long denominations need visual checks. `null` balance is unknown, not zero. Reward states locked, available, pending, claimed, error; claim disables further requests until caller resolves state. The host must handle errors, idempotency, authorization and authoritative ledger reconciliation. Achievement completion does not automatically award credits. Caller supplies approved labels, provenance and game-specific eligibility. No invented prices or paid packages in this studio. Future commerce UI must show exact product, quantity, total, currency, terms, status and platform purchase flow; avoid dark patterns and misleading scarcity. Future physical NFC redemption UI must distinguish scanning, verifying, already redeemed, success and failure; no NFC identifiers or proof of ownership encoded by the visuals.

The standalone wallet.html uses local simulated grant confirmation/failure and reset. No storage or network. Numeric text accompanies illustrations; statuses are explicit; no sound or motion required. Native, accessibility, browser, real commerce and rights checks remain outstanding. Run tools/test_wallet.py with Playwright Chromium. Tests supplied, not executed.
