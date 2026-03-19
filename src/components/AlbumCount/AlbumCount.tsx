import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';

export type AlbumCountProps = {
	/**
	 * The number of photos/albums to display
	 */
	albumCount?: number;
	/**
	 * The visual representation of the album count (Sticker, div with icon, etc.)
	 */
	children: (count: number) => React.ReactNode;
	/**
	 * Optional ID for the sr-only label (useful for aria-labelledby)
	 */
	labelId?: string;
} & Omit<SVComponentWithRef<'p'>, 'children'>;

/**
 * A component that renders album count with proper accessibility.
 * Handles the conditional rendering and screen reader text automatically.
 * This component needs a child to visually render anything.
 */
const AlbumCount = ({
	albumCount,
	children,
	labelId,
	ref,
	...rest
}: AlbumCountProps) => {
	if (!albumCount || albumCount <= 0) {
		return null;
	}

	return (
		<ErrorBoundary name='Album Count'>
			<p
				className='sr-only'
				id={labelId}
				ref={ref}
				{...rest}
			>
				{albumCount} {albumCount === 1 ? 'Photo' : 'Photos'}
			</p>
			{children(albumCount)}
		</ErrorBoundary>
	);
};
export default AlbumCount;
