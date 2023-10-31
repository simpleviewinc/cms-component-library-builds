import React from 'react';
import { Button } from '../components';
import { useToggle } from '../hooks';

export function throwTestError() {
	throw new Error('Ooops, I broke it... on purpose! XD');
}

const ErrorTestComponent = () => {
	const [throwError, toggleError] = useToggle(false);

	if (throwError) {
		throwTestError();
	}

	return <Button onClick={toggleError}>Throw an error</Button>;
};

export default ErrorTestComponent;
