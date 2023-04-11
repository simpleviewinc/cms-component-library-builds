export enum PostcardVariants {
	'one-across',
	'two-across',
}

export const aspectRatios: {
	[Property in keyof typeof PostcardVariants]: [number, number];
} = {
	'one-across': [3, 2],
	'two-across': [4, 3],
};
