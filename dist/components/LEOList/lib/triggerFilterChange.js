const triggerChangeEvent = (triggeredInput) => {
    var _a, _b;
    let input = document.querySelector(`[name='${triggeredInput.id}']`);
    if (triggeredInput.type === 'radio') {
        input = document.getElementById(triggeredInput.id);
    }
    if (!input) {
        if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.error(`Input element with name ${triggeredInput.id} not found.`);
        }
        return;
    }
    if (triggeredInput.type === 'toggle') {
        // prevents clear from re-toggling
        if (!input.checked) {
            return;
        }
    }
    if (triggeredInput.type === 'checkbox') {
        // prevents clear from re-toggling
        if (!input.checked) {
            return;
        }
    }
    let eventType = 'input';
    if (triggeredInput.type === 'checkbox' ||
        triggeredInput.type === 'toggle' ||
        triggeredInput.type === 'radio') {
        eventType = 'click';
        const descChecked = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'checked');
        if (descChecked) {
            (_a = descChecked === null || descChecked === void 0 ? void 0 : descChecked.set) === null || _a === void 0 ? void 0 : _a.call(input, triggeredInput.value);
        }
        else if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.error('Descriptor for "checked" not found.');
        }
    }
    else {
        const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value');
        if (desc) {
            (_b = desc === null || desc === void 0 ? void 0 : desc.set) === null || _b === void 0 ? void 0 : _b.call(input, triggeredInput.value);
        }
        else if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.error('Descriptor for "value" not found.');
        }
    }
    const event = new Event(eventType, { bubbles: true });
    input.dispatchEvent(event);
};
export default triggerChangeEvent;
