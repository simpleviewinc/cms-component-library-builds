import React from 'react';

export type CheckBoxIconProps = {
	size: 'sm' | 'lg';
	disabled: boolean;
};

export const CheckBoxCheckedIcon = ({
	size,
	disabled,
}: CheckBoxIconProps) => {
	let iconSize = 12;
	if (size === 'lg') {
		iconSize = 14;
	}
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width={iconSize}
			height={iconSize}
			viewBox='0 0 12 12'
			fill='none'
		>
			<path
				d='M10 3L4.5 8.5L2 6'
				stroke='white'
				strokeWidth={disabled ? '2' : '1.6666'}
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
};

export const CheckBoxIndeterminateIcon = ({
	size,
	disabled,
}: CheckBoxIconProps) => {
	let iconSize = 12;
	if (size === 'lg') {
		iconSize = 14;
	}
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width={iconSize}
			height={iconSize}
			viewBox='0 0 12 12'
			fill='none'
		>
			<path
				d='M2.5 6H9.5'
				stroke='white'
				strokeWidth={disabled ? '2' : '1.6666'}
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
};
