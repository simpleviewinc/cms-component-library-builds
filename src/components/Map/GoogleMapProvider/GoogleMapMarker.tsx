import React from 'react';

import styles from './GoogleMapMarker.module.css';
import Link, { LinkAsset } from '../../Link';
import { POI } from '../types';
import Icon from '../../Icon';

export type MarkerProps = {
	// eslint-disable-next-line react/no-unused-prop-types
	lat: number;
	// eslint-disable-next-line react/no-unused-prop-types
	lng: number;
	icon: React.ReactNode;
	id: string;
	title?: string;
	description?: string;
	link?: LinkAsset;
	selectedPOI: POI['id'] | undefined;
	setSelectedPOI: React.Dispatch<
		React.SetStateAction<POI['id'] | undefined>
	>;
	handler: (_id: string) => void;
} & React.HTMLAttributes<HTMLElement>;

const Marker = ({
	id,
	title,
	description,
	icon,
	handler,
	link,
	selectedPOI,
	setSelectedPOI,
}: MarkerProps) => {
	const markerRef = React.useRef<HTMLDivElement>(null);
	const btnRef = React.useRef<HTMLButtonElement>(null);

	function handleClick() {
		if (selectedPOI === id) {
			setSelectedPOI(undefined);
			btnRef.current?.focus();
			return;
		}

		setSelectedPOI(id);
		handler(id);
	}

	React.useEffect(() => {
		function handleEscape(e: KeyboardEvent) {
			if (
				e.key === 'Escape' &&
				(markerRef.current?.contains(document.activeElement) ||
					btnRef.current === document.activeElement)
			) {
				setSelectedPOI(undefined);
				btnRef.current?.focus();
			}
		}

		if (selectedPOI === id) {
			document.addEventListener('keydown', handleEscape);
		}

		return () =>
			document.removeEventListener('keydown', handleEscape);
	}, [id, btnRef, markerRef, selectedPOI, setSelectedPOI]);

	return (
		<div
			ref={markerRef}
			className={`${styles.marker} ${
				selectedPOI === id && styles.active
			}`}
		>
			<button
				ref={btnRef}
				aria-label={`Show information about ${title}`}
				className={styles.btn}
				onClick={handleClick}
			>
				<span aria-hidden='true'>{icon}</span>
			</button>
			{selectedPOI === id ? (
				<article className={styles.info}>
					<button
						aria-label={`Hide information about ${title}`}
						className={styles.close}
						onClick={handleClick}
					>
						<span aria-hidden='true'>
							<Icon name='times' />
						</span>
					</button>
					<h1 className={styles.title}>{title}</h1>
					<p className={styles.description}>{description}</p>
					{!!link && (
						<Link
							to={link}
							className={styles.link}
						>
							Details
						</Link>
					)}
					<span
						className={styles.arrow}
						aria-hidden='true'
					/>
				</article>
			) : null}
		</div>
	);
};

export default Marker;
