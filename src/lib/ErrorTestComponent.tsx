import React from 'react';
import { Button } from '../components';
import { useToggle } from '../hooks';

const ErrorTestComponent = () => {
	const [throwError, toggleError] = useToggle(false);

	if (throwError) {
		throw new Error('Ooops, I broke it... on purpose! XD');
	}

	return <Button onClick={toggleError}>Throw an error</Button>;
};

export default ErrorTestComponent;
