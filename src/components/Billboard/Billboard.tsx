import React, { forwardRef, useId } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { BillboardProps } from './billboard-types';
import ClassicBillboard from './variants/ClassicBillboard';
import SlimBillboard from './variants/SlimBillboard';
import CarouselBillboard from './variants/CarouselBillboard';
import VideoBillboard from './variants/VideoBillboard';
import MosaicBillboard from './variants/MosaicBillboard';
import styles from './Billboard.module.css';

/**
 * Billboard displays data as a viewport-width image with a text overlay.
 */
const Billboard = forwardRef<HTMLElement, BillboardProps>(
	function Billboard(
		{
			data,
			variant = 'classic',
			titleGraphic = undefined,
			video = undefined,
			className = '',
			...otherProps
		},
		ref,
	) {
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
						<CarouselBillboard
							ref={ref}
							className={classes}
							data={dataArray}
							titleID={titleID}
							{...propsSansPhotoCredit}
						/>
					</ErrorBoundary>
				);
			case 'video':
				return (
					<ErrorBoundary name='Video Billboard'>
						<VideoBillboard
							ref={ref}
							className={classes}
							data={firstDatum}
							titleID={titleID}
							titleGraphic={titleGraphic}
							video={video}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
			case 'mosaic':
				return (
					<ErrorBoundary name='Mosaic Billboard'>
						<MosaicBillboard
							ref={ref}
							className={classes}
							data={dataArray}
							titleID={titleID}
							{...propsSansPhotoCredit}
						/>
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
	},
);

export default Billboard;
