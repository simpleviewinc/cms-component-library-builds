// eslint-disable-next-line @typescript-eslint/no-explicit-any
const triggerChangeEvent = (triggeredInput: { id: string; value: any; type?: string }) => {
  let input = document.querySelector(
    `[name='${triggeredInput.id}']`,
  );
  if (triggeredInput.type === 'radio') {
    input = document.getElementById(triggeredInput.id);
  }
  if (!input) {
    if (process.env.NODE_ENV !== 'production') {
        // eslint-disable-next-line no-console
        console.error(
        `Input element with name ${triggeredInput.id} not found.`,
      );
    };
    return;
  }
  if (triggeredInput.type === 'toggle') {
    // prevents clear from re-toggling
    if (!(input as HTMLInputElement).checked) {
      return;
    }
  }
  if (triggeredInput.type === 'checkbox') {
    // prevents clear from re-toggling
    if (!(input as HTMLInputElement).checked) {
      return;
    }
  }
  let eventType = 'input';
  if (
    triggeredInput.type === 'checkbox' ||
    triggeredInput.type === 'toggle' ||
    triggeredInput.type === 'radio'
  ) {
    eventType = 'click';
    const descChecked = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(input),
      'checked',
    );
    if (descChecked) {
      descChecked?.set?.call(input, triggeredInput.value);
    } else if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error(
        'Descriptor for "checked" not found.',
      );
    }
  } else {
    const desc = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(input),
      'value',
    );
    if (desc) {
      desc?.set?.call(input, triggeredInput.value);
    } else if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('Descriptor for "value" not found.');
    }
  }
  const event = new Event(eventType, { bubbles: true });
  input.dispatchEvent(event);
};

export default triggerChangeEvent;