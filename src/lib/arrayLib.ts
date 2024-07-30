/* eslint-disable import/prefer-default-export */
type IndexArrayReturnType = {
	[index: string]: {
		[index: string]: any;
	};
};

function getIndexValue(
	variable: { [index: string]: any },
	path: string[],
): string {
	let temp = variable;

	for (let i = 0; i < path.length; i++) {
		temp = temp[path[i]];
	}

	return String(temp);
}

export function indexArray(
	array: { [index: string]: any }[],
	key: string | string[] | ((arg: object) => string),
	multiple = false,
): IndexArrayReturnType {
	const indexed: IndexArrayReturnType = {};

	for (let i = 0; i < array.length; i++) {
		const item = array[i];
		const tempKey =
			key instanceof Function
				? key(item)
				: getIndexValue(item, [key].flat());

		if (multiple) {
			if (indexed[tempKey] === undefined) indexed[tempKey] = [];

			indexed[tempKey].push(item);
		} else indexed[tempKey] = item;
	}

	return indexed;
}
