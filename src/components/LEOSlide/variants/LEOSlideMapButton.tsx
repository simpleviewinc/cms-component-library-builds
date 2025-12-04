import React, { forwardRef } from 'react';
import { faLocationDot } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import Button from '../../Button';
import { SVComponent } from '../../../types/shared';
import ErrorBoundary from '../../ErrorBoundary';
import { POI } from '../../Map/types';
import styles from '../LEOSlide.module.css';

export type LEOMapButtonProps = {
	onMapButtonClickHandler: React.Dispatch<
		React.SetStateAction<POI['recid']>
	>;
	onMapButtonClickCallback?: () => void;
	slideId: POI['recid'];
	title?: string;
} & SVComponent;

const LEOSlideMapButton = forwardRef<
	HTMLButtonElement,
	LEOMapButtonProps
>(function LEOSlideMapButton(
	{
		onMapButtonClickHandler,
		onMapButtonClickCallback,
		className = '',
		title = 'View On Map',
		slideId,
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: ['map-button', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const handleButtonClick = (e: React.MouseEvent) => {
		e.preventDefault();
		onMapButtonClickCallback?.();
		if (!slideId) return;
		try {
			const value = parseInt(String(slideId), 10);
			if (Number.isNaN(value)) {
				throw new Error('slideId is NaN');
			}
			onMapButtonClickHandler(value);
		} catch (_e) {
			onMapButtonClickHandler(slideId);
		}
	};

	return (
		<ErrorBoundary name='View On Map Button'>
			<Button
				ref={ref}
				className={classes}
				size='small'
				variant='link'
				startIcon={{ def: faLocationDot }}
				onClick={(e) => handleButtonClick(e)}
				{...args}
			>
				{title}
			</Button>
		</ErrorBoundary>
	);
});

export default LEOSlideMapButton;
