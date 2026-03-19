import React, { useState, useEffect } from 'react';
import { faXmark } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import {
	SVComponentWithRef,
	HeadingType,
	MediaType,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link, { LinkAsset, type LinkProps } from '../Link';
import Icon from '../Icon';
import { Text } from '../Text';
import SlideMedia from '../SlideMedia';
import { useCookies } from '../../hooks';
import styles from './Announcements.module.css';

export type AnnouncementsProps = {
	/**
	 * The id of the announcement slide.
	 */
	id: string;
	/**
	 * The title of the announcement slide.
	 */
	title: string;
	/**
	 * The desctiption of the announcement slide.
	 */
	description?: string;
	/**
	 * The link object for the announcement slide.
	 */
	link?: LinkAsset;
	/**
	 * The asset object of the announcement slide.
	 */
	asset?: MediaType;
	/**
	 * The label of the call to action button. Default: 'Read More'.
	 */
	ctaLabel?: string;
	/**
	 * The background color of the announcement slide.
	 */
	slideColor?: string;
	/**
	 * Determines the heading tag of the announcement title.
	 */
	heading?: HeadingType;
	/**
	 * Overrides for the call to action button styling that appears if there is a link in the slide object.
	 */
	ctaButtonProps?: Omit<LinkProps, 'to'> & {
		label?: string | React.ReactElement;
	};
	/**
	 * Toggles the visibility of the image.
	 */
	hideImage?: boolean;
	/**
	 * Toggles the visibility of the `Read More` button.
	 */
	hideLink?: boolean;
	/**
	 * Changes the content of the close button.
	 */
	closeButtonContent?: string | React.ReactElement;
} & SVComponentWithRef;

/**
 * An announcement banner at the top of a page.
 *
 * The following CSS variables can be utilized to override default styles:
 * - `--announcements-bg-color-override`: An override for the background color that can be set at slide level.
 * - `--announcements-close-transition-override`: Overrides the transitions when Announcements closes.
 * - `--announcements-padding-override`: Overrides the padding of the Announcements.
 * - `--announcements-body-content-max-width-override`: Overrides the max-width of the Announcements content.
 * - `--announcements-color-override`: Overrides the text color for the Announcements component.
 * - `--announcements-title-font-size-override`, `--announcements-title-line-height-override`, `--announcements-title-letter-spacing-override`, `--announcements-title-font-weight-override`: Overrides for the Announcements title text.
 * - `--announcements-description-font-size-override`, `--announcements-description-line-height-override`, `--announcements-description-letter-spacing-override`, `--announcements-description-font-weight-override`: Overrides for the Announcements description text.
 * - `--announcements-image-max-width-override`, `--announcements-image-max-height-override`: Overrides for the Announcements image size.
 * - `--announcements-image-border-radius-override`: Overrides for the Announcements image border radius.
 */
const Announcements = ({
	id,
	title,
	description,
	link,
	asset,
	ctaLabel,
	slideColor,
	heading = 3,
	ctaButtonProps,
	hideImage = false,
	hideLink = false,
	closeButtonContent,
	className = '',
	ref,
	style,
	...otherProps
}: AnnouncementsProps) => {
	const { getCookie, setCookie } = useCookies();
	const cookieName = `announcements_${id}`;
	const hasSeenAnnouncement = getCookie(cookieName);

	const [isOpen, setIsOpen] = useState(true);
	const [useTransition, setUseTransition] = useState<boolean>();
	const classes = getClasses({
		classes: [
			'announcements',
			isOpen ? 'visible' : 'hidden',
			useTransition ? 'transition' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const handleCloseAnnouncement = () => {
		setCookie({
			name: cookieName,
			value: 'true',
			path: '/',
			'max-age': 1438560 * 60, // 999 days
		});
		setUseTransition(true);
	};

	useEffect(() => {
		if (!useTransition) return undefined;
		const timeout = setTimeout(() => {
			setIsOpen(false);
		}, 500);

		return () => clearTimeout(timeout);
	}, [useTransition]);

	if (!id || !title) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.error(
				'A slide must be provided to render the announcement.',
			);
		}
		return <div />;
	}

	if (hasSeenAnnouncement) {
		return <div />;
	}

	return (
		<ErrorBoundary name='Announcements'>
			<div
				ref={ref}
				className={classes}
				style={
					{
						...(slideColor
							? {
									'--announcements-bg-color':
										slideColor,
							  }
							: {}),
						...style,
					} as React.CSSProperties
				}
				{...otherProps}
			>
				<div className={styles.body}>
					{!hideImage && asset?.type === 'image' && (
						<SlideMedia
							className={styles['announcement-img-cont']}
							asset={{
								...asset,
								loading: 'eager',
							}}
							aria-label={title}
						/>
					)}
					<Text
						className={styles.title}
						as={`h${heading}`}
					>
						{title}
					</Text>
					<div className={styles.content}>
						<Text className={styles.description}>
							{description}
						</Text>
						{!hideLink && link && (
							<Link
								{...ctaButtonProps}
								className={styles['read-more']}
								to={link}
								variant={
									ctaButtonProps?.variant ||
									'secondaryGray'
								}
								size={ctaButtonProps?.size || 'small'}
							>
								{ctaButtonProps?.label ||
									ctaLabel ||
									'Read More'}
							</Link>
						)}
					</div>
				</div>
				<button
					className={styles['close-button']}
					aria-label='Close announcement'
					onKeyDown={(e) => {
						if (
							e.key === 'Enter' ||
							e.key === 'Space' ||
							e.code === 'Enter' ||
							e.code === 'Space'
						) {
							handleCloseAnnouncement();
						}
					}}
					onClick={handleCloseAnnouncement}
				>
					{closeButtonContent ?? (
						<Icon
							def={faXmark}
							iconSize='lg'
						/>
					)}
				</button>
			</div>
		</ErrorBoundary>
	);
};

export default Announcements;
