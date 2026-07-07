export function isOfferType(item) {
    // About the best we can do to infer this is of an OfferType
    // is to check for the presence of a redeemstart property
    return 'redeemstart' in item;
}
export function isEventType(item) {
    // About the best we can do to infer this is of an EventType
    // is to check for the presence of a eventid property
    return 'eventid' in item;
}
