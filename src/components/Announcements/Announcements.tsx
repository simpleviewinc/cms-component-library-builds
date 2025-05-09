import React, { useState, forwardRef, useEffect } from 'react';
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
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * An announcement banner at the top of a page.
 */
const Announcements = forwardRef<HTMLDivElement, AnnouncementsProps>(
  function Announcements({ slide, heading = 3, readMoreButtonProps, className = '', style, ...otherProps }, ref) {

		const { getCookie, setCookie } = useCookies();
		const cookieName = `announcements_${slide._id}`;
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
				console.error('A slide must be provided to render.');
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
						<Icon
							iconSize='lg'
							name='times'
						/>
					</button>
					<div className={styles.body}>
						{!!slide?.asset && (
							<SlideMedia
								className={styles['announcement-img-cont']}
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
							{slide.link && (
								<Link
									{...readMoreButtonProps}
									className={styles['read-more']}
									to={slide.link}
									variant={readMoreButtonProps?.variant || 'secondaryGray'}
									size={readMoreButtonProps?.size || 'small'}
								>
									{readMoreButtonProps?.label ||
										'Read More'}
								</Link>
							)}
						</div>
					</div>
				</div>
			</ErrorBoundary>
		);
  },
);

export default Announcements;
