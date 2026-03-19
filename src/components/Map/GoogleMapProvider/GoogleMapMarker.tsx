import React from 'react';
import { MapPoi } from '../types';
import MapPinSlide, { MapPinSlideProps } from '../../MapPinSlide';
import styles from './GoogleMapMarker.module.css';
import { GoogleMapMarkerIcon } from './GoogleMapMarkerIcon';

export type MarkerProps = Pick<MapPoi, 'icon' | 'id' | 'title'> & {
	setSelectedPOI: React.Dispatch<
		React.SetStateAction<MapPoi['id'] | undefined>
	>;
	handler: (id: MapPoi['id']) => void;
	isSelected?: boolean;
	slideProps?: Omit<Partial<MapPinSlideProps>, 'title'>;
} & Omit<React.HTMLAttributes<HTMLElement>, 'id' | 'title'>;

const Marker = ({
	icon,
	setSelectedPOI,
	handler,
	id,
	isSelected,
	title,
	slideProps,
}: MarkerProps) => {
	const markerRef = React.useRef<HTMLDivElement>(null);
	const btnRef = React.useRef<HTMLButtonElement>(null);

	function handleClick() {
		if (isSelected) {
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

		if (isSelected) {
			document.addEventListener('keydown', handleEscape);
		}

		return () =>
			document.removeEventListener('keydown', handleEscape);
	}, [btnRef, markerRef, setSelectedPOI, isSelected]);

	return (
		<div
			ref={markerRef}
			className={`${styles.marker} ${
				isSelected && styles.active
			}`}
			data-map-marker
		>
			<button
				ref={btnRef}
				aria-label={`Show information about ${title}`}
				className={styles.btn}
				onClick={handleClick}
			>
				<span aria-hidden='true'>
					<GoogleMapMarkerIcon icon={icon} />
				</span>
			</button>
			{isSelected && title && (
				<div className={styles.info}>
					<MapPinSlide
						title={title}
						{...slideProps}
					/>
				</div>
			)}
		</div>
	);
};

export default Marker;
