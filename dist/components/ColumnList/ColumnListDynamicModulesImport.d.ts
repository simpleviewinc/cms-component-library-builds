import type { ColumnListComponentKey } from './types';
declare const loadStyles: (type: ColumnListComponentKey) => Promise<typeof import("*.css") | null>;
export default loadStyles;
