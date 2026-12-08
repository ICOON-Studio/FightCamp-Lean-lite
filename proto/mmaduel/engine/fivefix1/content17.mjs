// FIVEFIX1 loader for TEST 1.7: rules_v17.json + content_v17.json, the way loadV16 reads v16 (the same content builder).
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { loadV16 } from '../tourney1/content16.mjs';
export const RULES_FILE_V17 = join(ENGINE, 'rules_v17.json');
export const loadV17 = (file = RULES_FILE_V17, over = {}) => loadV16(file, over);
