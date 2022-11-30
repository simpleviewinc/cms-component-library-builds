import './typography.css';

import React from 'react';

const TypographyStyleVariants = {
	heading1: 'heading1',
	heading2: 'heading2',
	heading3: 'heading3',
	heading4: 'heading4',
	heading5: 'heading5',
	heading6: 'heading6',
	body1: 'body1',
	body2: 'body2',
} as const;

export interface TypographyProps {
	tag?: React.ElementType;
	children?: React.ReactNode;
	align?: 'center' | 'left' | 'right';
	classes?: string[];
	marginBottom?: number;
	truncate?: number;
	variant?: typeof TypographyStyleVariants[keyof typeof TypographyStyleVariants];
}

export const Typography: React.FC<TypographyProps> = (props) => {
	const {
		tag: Tag = 'p',
		children,
		align = 'center',
		classes = [],
		marginBottom = 10,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		variant = 'body1',
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		truncate,
	} = props;

	const allClasses = `${classes.join(' ')} ${align}`;
	const margin = marginBottom;

	return (
		<Tag
			className={allClasses}
			style={{ marginBottom: margin }}
		>
			{children}
		</Tag>
	);
};
