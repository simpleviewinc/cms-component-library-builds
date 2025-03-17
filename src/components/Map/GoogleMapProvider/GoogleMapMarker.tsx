import React from 'react';
import { POI } from '../types';
import { ListingCategoryMap } from '../../../types/LEO/LEOSharedTypes';
import MapPinSlide from '../../MapPinSlide';
import type { ListingType } from '../../../types/LEO/ListingType';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import styles from './GoogleMapMarker.module.css';

export type MarkerProps = {
	// eslint-disable-next-line react/no-unused-prop-types
	lat: number;
	// eslint-disable-next-line react/no-unused-prop-types
	lng: number;
	icon: React.ReactNode;
	data: ListingType | ListingDetailType;
	selectedPOI: POI['recid'] | undefined;
	setSelectedPOI: React.Dispatch<
		React.SetStateAction<POI['recid'] | undefined>
	>;
	listingsCategoryMap?: ListingCategoryMap;
	handler: (_id: POI['recid']) => void;
} & React.HTMLAttributes<HTMLElement>;

const Marker = ({
	icon,
	data,
	selectedPOI,
	setSelectedPOI,
	listingsCategoryMap,
	handler,
}: MarkerProps) => {
	const markerRef = React.useRef<HTMLDivElement>(null);
	const btnRef = React.useRef<HTMLButtonElement>(null);

	function handleClick() {
		if (selectedPOI === data.recid) {
			setSelectedPOI(undefined);
			btnRef.current?.focus();
			return;
		}

		setSelectedPOI(data.recid);
		handler(data.recid);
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

		if (selectedPOI === data.recid) {
			document.addEventListener('keydown', handleEscape);
		}

		return () =>
			document.removeEventListener('keydown', handleEscape);
	}, [data.recid, btnRef, markerRef, selectedPOI, setSelectedPOI]);

	return (
		<div
			ref={markerRef}
			className={`${styles.marker} ${
				selectedPOI === data.recid && styles.active
			}`}
			data-map-marker
		>
			<button
				ref={btnRef}
				aria-label={`Show information about ${data.title}`}
				className={styles.btn}
				onClick={handleClick}
			>
				<span aria-hidden='true'>{icon}</span>
			</button>
			{(selectedPOI === data.recid && listingsCategoryMap) ? (
				<div className={styles.info}>
					<MapPinSlide
						data={data}
						listingsCategoryMap={listingsCategoryMap}
					/>
				</div>
			) : null}
		</div>
	);
};

export default Marker;
