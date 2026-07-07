import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
/**
 * A component that renders album count with proper accessibility.
 * Handles the conditional rendering and screen reader text automatically.
 * This component needs a child to visually render anything.
 */
const AlbumCount = ({ albumCount, children, labelId, ref, ...rest }) => {
    if (!albumCount || albumCount <= 0) {
        return null;
    }
    return (React.createElement(ErrorBoundary, { name: 'Album Count' },
        React.createElement("p", { className: 'sr-only', id: labelId, ref: ref, ...rest },
            albumCount,
            " ",
            albumCount === 1 ? 'Photo' : 'Photos'),
        children(albumCount)));
};
export default AlbumCount;
