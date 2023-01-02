export default function substringOnWord(
	text: string,
	limit: number,
	opts: { ellipsis?: boolean } = {},
) {
	// opts.ellipsis - appends ellipsis in the event the string is trimmed
	if (text === undefined || text.length === undefined) return text;

	let newLimit = Math.min(limit, text.length);
	const newString = text.substring(0, newLimit);

	// We don't need to split. You have the full string!
	if (newLimit === text.length) return text;

	while (newLimit !== 0 && text[newLimit] !== ' ') {
		newLimit--;
	}

	// append an ellipsis to the string
	if (opts.ellipsis && newString !== '') return `${newString} ...`;

	return newString;
}
