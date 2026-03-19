import { LEODetailSimilarType } from './detail/LEODetailSharedTypes';
import { EventType } from './EventType';
import { OfferType } from './OfferType';

export function isOfferType(
	item: LEODetailSimilarType['data'][number],
): item is OfferType {
	// About the best we can do to infer this is of an OfferType
	// is to check for the presence of a redeemstart property
	return 'redeemstart' in item;
}

export function isEventType(
	item: LEODetailSimilarType['data'][number],
): item is EventType {
	// About the best we can do to infer this is of an EventType
	// is to check for the presence of a eventid property
	return 'eventid' in item;
}
