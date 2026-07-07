import React from 'react';
import Link from './Link';
/**
 * The `WrapLink` component takes an optional `link` property and, if it exists, renders an anchor (`<a>`) tag. Otherwise, it renders a `<span>` tag.
 */
const WrapLink = ({ link, children, className = '', ...rest }) => {
    if (link) {
        return (React.createElement(Link, { to: link, className: className, variant: 'inherit', ...rest }, children));
    }
    return (React.createElement("span", { className: className, ...rest }, children));
};
export default WrapLink;
