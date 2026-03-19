import React from 'react';
import { Button, ButtonProps } from '..';
import { useToggle } from '../../hooks';

export function throwTestError() {
	throw new Error('Ooops, I broke it... on purpose! XD');
}

const ErrorTestComponent = ({ ref, ...props }: ButtonProps) => {
	const [throwError, toggleError] = useToggle(false);

	if (throwError) {
		throwTestError();
	}

	return (
		<Button
			ref={ref}
			onClick={toggleError}
			{...props}
		>
			Throw an error
		</Button>
	);
};

export default ErrorTestComponent;
