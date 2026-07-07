import React from 'react';
import { Button } from '..';
import { useToggle } from '../../hooks';
export function throwTestError() {
    throw new Error('Ooops, I broke it... on purpose! XD');
}
const ErrorTestComponent = ({ ref, ...props }) => {
    const [throwError, toggleError] = useToggle(false);
    if (throwError) {
        throwTestError();
    }
    return (React.createElement(Button, { ref: ref, onClick: toggleError, ...props }, "Throw an error"));
};
export default ErrorTestComponent;
