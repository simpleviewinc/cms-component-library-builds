import './Text.module.css';

import React, { forwardRef } from 'react';

enum TextStyleVariants {
	heading1 = 'text-heading1',
	heading2 = 'text-heading2',
	heading3 = 'text-heading3',
	heading4 = 'text-heading4',
	heading5 = 'text-heading5',
	heading6 = 'text-heading6',
	body1 = 'text-body1',
	body2 = 'text-body2',
}

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
	as?: React.ElementType;
	variant?: typeof TextStyleVariants;
	children?: React.ReactNode;
	className?: string;
}

const Text = forwardRef<HTMLLIElement, TextProps>(function Text(
	props,
	ref,
) {
	const {
		as: Component = 'p',
		variant = 'body1',
		children,
		className,
		...extraProps
	} = props;

	return (
		<Component
			ref={ref}
			className={`text ${variant} ${className}`}
			{...extraProps}
		>
			{children}
		</Component>
	);
});

export default Text;
