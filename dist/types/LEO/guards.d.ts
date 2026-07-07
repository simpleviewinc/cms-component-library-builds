import { LEODetailSimilarType } from './detail/LEODetailSharedTypes';
import { EventType } from './EventType';
import { OfferType } from './OfferType';
export declare function isOfferType(item: LEODetailSimilarType['data'][number]): item is OfferType;
export declare function isEventType(item: LEODetailSimilarType['data'][number]): item is EventType;
