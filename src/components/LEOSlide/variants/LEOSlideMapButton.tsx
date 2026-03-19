import React from 'react';
import { faLocationDot } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import Button from '../../Button';
import {
	SVComponentWithChildrenAndRef,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import ErrorBoundary from '../../ErrorBoundary';
import styles from '../LEOSlide.module.css';

export type LEOMapButtonProps = {
	onViewOnMapClick: (id: SVSharedCollectionTypeBase['id']) => void;
	id: SVSharedCollectionTypeBase['id'];
	title?: string;
} & SVComponentWithChildrenAndRef<'button'>;

const LEOSlideMapButton = ({
	onViewOnMapClick,
	id,
	className = '',
	title = 'View On Map',
	...args
}: LEOMapButtonProps) => {
	const classes = getClasses({
		classes: ['map-button', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const handleButtonClick = (e: React.MouseEvent) => {
		e.preventDefault();
		onViewOnMapClick(id);
	};

	return (
		<ErrorBoundary name='View On Map Button'>
			<Button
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
};

export default LEOSlideMapButton;
