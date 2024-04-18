export default function getOrValidateLocale(
	localeArg?: string,
): string {
	let locale = 'en-US';
	if (localeArg) {
		locale = localeArg;
	} else if (typeof window !== 'undefined') {
		locale = window.navigator?.language || 'en-US';
	}
	try {
		new Date().toLocaleString(locale);
	} catch (_e) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(`Calendar: Invalid locale: ${locale}`);
		}
		if (typeof window !== 'undefined') {
			locale = window.navigator?.language || 'en-US';
		}
	}

	return locale;
}
