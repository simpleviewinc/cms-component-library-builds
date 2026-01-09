import React, { useState, forwardRef, useEffect } from 'react';
import { faXmark } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { type DataType } from '../../types/data-types';
import Link, { type LinkProps } from '../Link';
import Icon from '../Icon';
import { Text } from '../Text';
import SlideMedia from '../SlideMedia';
import { useCookies } from '../../hooks';
import styles from './Announcements.module.css';

export type AnnouncementsProps = {
	/**
	 * The slide with the announcement information.
	 */
	slide: DataType & {
		color?: string;
	};
	/**
	 * Determines the heading tag of the announcement title.
	 */
	heading?: HeadingType;
	/**
	 * Overrides for the `read more` button that appears if there is a link in the slide object. The button's default text is `Read More`.
	 */
	readMoreButtonProps?: Omit<LinkProps, 'to'> & {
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
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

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
const Announcements = forwardRef<HTMLDivElement, AnnouncementsProps>(
	function Announcements(
		{
			slide,
			heading = 3,
			readMoreButtonProps,
			hideImage = false,
			hideLink = false,
			closeButtonContent,
			className = '',
			style,
			...otherProps
		},
		ref,
	) {
		const { getCookie, setCookie } = useCookies();
		const cookieName = `announcements_${slide?._id}`;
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

		if (!slide) {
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
							...(slide?.color
								? {
										'--announcements-bg-color':
											slide?.color,
								  }
								: {}),
							...style,
						} as React.CSSProperties
					}
					{...otherProps}
				>
					<div className={styles.body}>
						{!hideImage && !!slide?.asset && (
							<SlideMedia
								className={
									styles['announcement-img-cont']
								}
								asset={{
									id: slide.asset._id,
									defaultSource: {
										imageUrl: slide.asset.thumbnail,
									},
									altText: slide.asset.altText,
									loading: 'eager',
								}}
								type={slide.asset.type}
								aria-label={slide.title}
							/>
						)}
						<Text
							className={styles.title}
							as={`h${heading}`}
						>
							{slide.title}
						</Text>
						<div className={styles.content}>
							<Text className={styles.description}>
								{slide.description}
							</Text>
							{!hideLink && slide.link && (
								<Link
									{...readMoreButtonProps}
									className={styles['read-more']}
									to={slide.link}
									variant={
										readMoreButtonProps?.variant ||
										'secondaryGray'
									}
									size={
										readMoreButtonProps?.size ||
										'small'
									}
								>
									{readMoreButtonProps?.label ||
										slide?.ctaLabel ||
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
	},
);

export default Announcements;
