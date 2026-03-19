import React, { useId, lazy, Suspense } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { BillboardProps } from './billboard-types';
import ClassicBillboard from './variants/ClassicBillboard';
import SlimBillboard from './variants/SlimBillboard';
import styles from './Billboard.module.css';

// Lazy load to avoid loading unless needed
const CarouselBillboard = lazy(
	() => import('./variants/CarouselBillboard'),
);
const VideoBillboard = lazy(() => import('./variants/VideoBillboard'));
const MosaicBillboard = lazy(
	() => import('./variants/MosaicBillboard'),
);

/**
 * Billboard displays data as a viewport-width image with a text overlay.
 */
const Billboard = ({
	data,
	variant = 'classic',
	titleGraphic = undefined,
	video = undefined,
	className = '',
	ref,
	...otherProps
}: BillboardProps) => {
	const classes = getClasses({
		classes: ['billboard', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const titleID = useId();
	const firstDatum = Array.isArray(data) ? data[0] : data;
	const dataArray = Array.isArray(data) ? data : [data];
	const propsSansPhotoCredit = { ...otherProps };
	delete propsSansPhotoCredit.photoCredit;

	switch (variant) {
		case 'slim':
			return (
				<ErrorBoundary name='Slim Billboard'>
					<SlimBillboard
						ref={ref}
						className={classes}
						data={firstDatum}
						titleID={titleID}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
		case 'carousel':
			return (
				<ErrorBoundary name='Carousel Billboard'>
					<Suspense fallback={<div />}>
						<CarouselBillboard
							ref={ref}
							className={classes}
							data={dataArray}
							titleID={titleID}
							{...propsSansPhotoCredit}
						/>
					</Suspense>
				</ErrorBoundary>
			);
		case 'video':
			return (
				<ErrorBoundary name='Video Billboard'>
					<Suspense fallback={<div />}>
						<VideoBillboard
							ref={ref}
							className={classes}
							data={firstDatum}
							titleID={titleID}
							titleGraphic={titleGraphic}
							video={video}
							{...otherProps}
						/>
					</Suspense>
				</ErrorBoundary>
			);
		case 'mosaic':
			return (
				<ErrorBoundary name='Mosaic Billboard'>
					<Suspense fallback={<div />}>
						<MosaicBillboard
							ref={ref}
							className={classes}
							data={dataArray}
							titleID={titleID}
							{...propsSansPhotoCredit}
						/>
					</Suspense>
				</ErrorBoundary>
			);
		default:
			return (
				<ErrorBoundary name='Classic Billboard'>
					<ClassicBillboard
						ref={ref}
						className={classes}
						data={firstDatum}
						titleID={titleID}
						{...otherProps}
					/>
				</ErrorBoundary>
			);
	}
};
export default Billboard;
