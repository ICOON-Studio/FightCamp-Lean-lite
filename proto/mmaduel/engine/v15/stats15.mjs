// V15MIX1 row = GUARDPOOL1's row (answer mix, pools, turn types; on READCARD1's) + SIGNATURE1's meter fields.
import { summarize15 as sumG } from '../v15g/stats15.mjs';
import { summarize15 as sumS } from '../v15s/stats15.mjs';
const SIG = ['mk', 'mCap', 'mMax', 'mPay', 'mPaid', 'mChanges', 'chopLimp'];
export function summarizeV15(st, meta) {
  const r = sumG(st, meta), s = sumS(st, meta);
  for (const k of SIG) r[k] = s[k];
  return r;
}
