import React from 'react';

import styles from './GoogleMapMarker.module.css';

export type MarkerProps = {
	// eslint-disable-next-line react/no-unused-prop-types
	lat: number;
	// eslint-disable-next-line react/no-unused-prop-types
	lng: number;
	id: string;
	title: string;
	description: string;
	icon: React.ReactNode;
	handler: (_id: string) => void;
} & React.HTMLAttributes<HTMLElement>;

const Marker = ({
	id,
	title,
	description,
	icon,
	handler,
}: MarkerProps) => (
	<button
		aria-label={`${title}: ${description}`}
		className={styles.marker}
		onClick={() => handler(id)}
	>
		{icon}
	</button>
);

export default Marker;