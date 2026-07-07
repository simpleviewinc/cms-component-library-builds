import type { RowComponentKey } from './types';
declare const loadStyles: (type: RowComponentKey) => Promise<typeof import("*.css") | null>;
export default loadStyles;
