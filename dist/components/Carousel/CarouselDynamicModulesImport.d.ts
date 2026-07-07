import type { CarouselComponentKey } from './types';
declare const loadStyles: (type: CarouselComponentKey) => Promise<typeof import("*.css") | null>;
export default loadStyles;
