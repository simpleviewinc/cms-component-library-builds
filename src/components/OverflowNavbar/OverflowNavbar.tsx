import React, {
	useState,
	useRef,
	useLayoutEffect,
	createRef,
	useCallback,
} from 'react';
import { faClose } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Button, { type ButtonProps } from '../Button';
import { usePopover, useBoundingClientRect } from '../../hooks';
import type { PopoverArgs } from '../../hooks/usePopover/usePopover';
import { LinkAsset, WrapLink } from '../Link';
import Icon, { IconProps } from '../Icon';
import styles from './OverflowNavbar.module.css';

export type OverflowNavbarProps = {
	/**
	 * An array of navaigation links from a collection.
	 */
	navLinks: {
		/**
		 * Title of the navigation link.
		 */
		title: string;
		/**
		 * Title of the navigation link.
		 */
		link: LinkAsset;
	}[];
	/**
	 * Props for the popover trigger button.
	 */
	triggerButtonProps?: ButtonProps;
	/**
	 * The text to display in the popover trigger button. Will default to 'All Categories' if not provided.
	 */
	triggerButtonText?: string;
	/**
	 * The text to display in the popover trigger button in mobile view. Will default non-mobile or 'All Categories' if not provided.
	 */
	triggerButtonTextMobile?: string;
	/**
	 * Props for the popover trigger button. Will default to non-mobile if not provided.
	 */
	triggerButtonMobileProps?: ButtonProps;
	/**
	 * Props for the popover close button.
	 */
	closeButtonProps?: ButtonProps;
	/**
	 * The position args for the popover.
	 */
	popoverPositionArgs?: PopoverArgs;
	/**
	 * The icon to display after the nav links in the popover.
	 */
	linkIcon?: IconProps;
	/**
	 * The gap between the link container and the overflow button. Units are in px.
	 */
	navLinkGap?: number;
	/**
	 * The text to show before the visible links.
	 */
	navLinkDescriptorText?: string;
	/**
	 * The max to show before they move to the overflow popover.
	 */
	maxVisible?: number;
} & SVComponentWithRef;

/**
 * Non-primary navigation that will show links and a popup with any overflow links.
 */
const OverflowNavbar = ({
	navLinks = [],
	popoverPositionArgs,
	triggerButtonProps = {
		size: 'large',
		variant: 'primary',
		'aria-label': 'All Categories',
	},
	closeButtonProps,
	triggerButtonText = 'All Categories',
	triggerButtonTextMobile,
	triggerButtonMobileProps,
	linkIcon,
	navLinkGap = 20,
	navLinkDescriptorText,
	maxVisible,
	className = '',
	ref,
	...otherProps
}: OverflowNavbarProps) => {
	const classes = getClasses({
		classes: ['overflow-navbar', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	let maxVisibleCount = maxVisible;
	if (
		maxVisible !== undefined &&
		(typeof maxVisible !== 'number' || Number.isNaN(maxVisible))
	) {
		if (process.env.NODE_ENV !== 'production') {
			// eslint-disable-next-line no-console
			console.warn(
				`maxVisible must be a number. It's value will be cleared.`,
			);
		}
		maxVisibleCount = undefined;
	} else if (maxVisible !== undefined && maxVisible < 1) {
		if (process.env.NODE_ENV !== 'production') {
			// eslint-disable-next-line no-console
			console.warn(
				`maxVisible must be a positive number. It will be updated to 1.`,
			);
		}
		maxVisibleCount = 1;
	}
	const mobileButtonText =
		triggerButtonTextMobile ?? triggerButtonText;
	const mobileButtonTrigger =
		triggerButtonMobileProps ?? triggerButtonProps;

	const [visibleLinks, setVisibleLinks] = useState<
		OverflowNavbarProps['navLinks']
	>(navLinks?.slice(0, maxVisibleCount));
	const [overflowLinks, setOverflowLinks] =
		useState<OverflowNavbarProps['navLinks']>(navLinks);
	const [initialized, setInitialized] = useState(false);
	const [isMobile, setIsMobile] = useState(false);

	const clientRef = useRef<HTMLDivElement>(null);
	const instanceRef = (ref ||
		clientRef) as React.RefObject<HTMLDivElement>;
	const listRef = useRef<HTMLDivElement>(null);
	const navLinkDescriptorTextRef = useRef<HTMLSpanElement>(null);
	const liRefs = useRef(
		navLinks?.map(() => createRef<HTMLLIElement>()),
	);
	const clientBounds = useBoundingClientRect(instanceRef);
	const NAV_GAP = navLinkGap || 20;
	const closeButtonArgs: ButtonProps = closeButtonProps || {
		size: 'medium',
		variant: 'secondaryGray',
		'aria-label': 'Close ',
		endIcon: {
			def: faClose,
			iconSize: 'md',
			widthType: 'fixed',
		},
	};

	const updateLinks = useCallback(() => {
		const visible: OverflowNavbarProps['navLinks'] = [];
		const overflow: OverflowNavbarProps['navLinks'] = [];
		let descriptorText = 0;
		if (navLinkDescriptorTextRef.current) {
			descriptorText =
				navLinkDescriptorTextRef.current.offsetWidth;
		} else {
			descriptorText = 0;
		}
		if (
			listRef.current &&
			clientBounds &&
			clientBounds?.width > 600
		) {
			const containerWidth =
				listRef.current.offsetWidth - NAV_GAP - descriptorText;
			let totalWidth = 0;

			navLinks.forEach((_, index) => {
				const linkEl = liRefs.current[index]
					.current as HTMLLIElement;
				if (linkEl) {
					const linkWidth = linkEl?.offsetWidth || 0;
					if (
						totalWidth + linkWidth > containerWidth ||
						(maxVisibleCount && index >= maxVisibleCount)
					) {
						overflow.push(navLinks[index]);
					} else {
						visible.push(navLinks[index]);
						totalWidth += linkWidth;
					}
				}
			});
			setVisibleLinks(visible);
			setOverflowLinks(overflow);
		} else {
			setVisibleLinks([]);
			setOverflowLinks(navLinks);
		}
		if (clientBounds && clientBounds?.width > 600) {
			setIsMobile(false);
		} else {
			setIsMobile(true);
		}
	}, [navLinks, clientBounds, NAV_GAP, listRef, maxVisibleCount]);

	useLayoutEffect(() => {
		updateLinks();
		const resizeHandler = () => {
			updateLinks();
		};
		if (initialized === false) {
			setInitialized(true);
		}

		window.addEventListener('resize', resizeHandler);
		return () =>
			window.removeEventListener('resize', resizeHandler);
	}, [updateLinks, initialized]);

	const [popover, trigger, PopoverStyles, id] = usePopover<
		HTMLElement,
		HTMLElement
	>(
		popoverPositionArgs !== undefined
			? { ...popoverPositionArgs }
			: {
					placement: [
						{
							anchor: 'viewport',
							block: 'start',
							inline: 'center',
							gap: 32,
						},
						{
							anchor: 'relative',
							position: 'bottom',
							alignment: 'end',
							gap: 17,
							breakpoint: 37.5,
						},
					],
			  },
	);

	if (!navLinks || navLinks.length === 0) {
		if (process.env.NODE_ENV !== 'production') {
			// eslint-disable-next-line no-console
			console.warn(
				`navLinks must be provided as an array and must not be empty.`,
			);
		}
		return <div />;
	}

	return (
		<ErrorBoundary name='Overflow Navbar'>
			<div
				ref={instanceRef}
				className={classes}
				{...otherProps}
			>
				{overflowLinks && (
					<Button
						className={`${
							styles['trigger-button-none-visible']
						} ${
							visibleLinks.length === 0 && !isMobile
								? styles.show
								: styles.hide
						} ${initialized ? 'init' : ''}`}
						{...(visibleLinks.length === 0 &&
							!isMobile && {
								...trigger,
							})}
						tabIndex={
							visibleLinks.length === 0 && !isMobile
								? 0
								: -1
						}
						aria-hidden={
							!(visibleLinks.length === 0 && !isMobile)
						}
						{...(isMobile
							? mobileButtonTrigger
							: triggerButtonProps)}
					>
						{isMobile
							? mobileButtonText
							: triggerButtonText}
					</Button>
				)}
				<div
					className={`${styles['visible-wrapper']} ${
						!visibleLinks.length ? styles['no-links'] : ''
					}`}
				>
					<div
						ref={listRef}
						className={styles['visible-list']}
					>
						{navLinkDescriptorText && (
							<span
								ref={navLinkDescriptorTextRef}
								className={styles.descriptor}
							>
								{navLinkDescriptorText}
							</span>
						)}
						{navLinks && (
							<ul className={styles.visible}>
								{navLinks.map((navLink, index) => (
									<li
										key={navLink.title}
										className={
											index >= visibleLinks.length
												? styles.hidden
												: styles.visible
										}
										aria-hidden={
											index >= visibleLinks.length
										}
										ref={liRefs.current[index]}
									>
										<WrapLink
											tabIndex={
												index >=
												visibleLinks.length
													? -1
													: 0
											}
											link={
												navLink.link as LinkAsset
											}
										>
											{navLink.title}
										</WrapLink>
									</li>
								))}
							</ul>
						)}
					</div>
					{overflowLinks && (
						<div className={styles['overflow-wrapper']}>
							<Button
								className={`${
									styles['trigger-button']
								} ${
									overflowLinks.length > 0
										? styles.visible
										: styles.hidden
								}`}
								{...((visibleLinks.length > 0 ||
									isMobile) && {
									...trigger,
								})}
								{...(isMobile
									? mobileButtonTrigger
									: triggerButtonProps)}
								tabIndex={
									visibleLinks.length > 0 || isMobile
										? 0
										: -1
								}
								aria-hidden={
									!(
										visibleLinks.length > 0 ||
										isMobile
									)
								}
							>
								{isMobile
									? mobileButtonText
									: triggerButtonText}
							</Button>
							<div
								className={styles['overflow-content']}
								aria-label={
									`${
										isMobile
											? mobileButtonText
											: triggerButtonText
									}` || 'View All'
								}
								{...popover}
							>
								<PopoverStyles />
								<Button
									className={styles['close-button']}
									{...closeButtonArgs}
									popoverTarget={id}
								/>
								<div
									className={styles['overflow-list']}
								>
									<ul className={styles.overflow}>
										{overflowLinks.map(
											(navLink) => (
												<li key={navLink.title}>
													<WrapLink
														link={
															navLink.link as LinkAsset
														}
													>
														{navLink.title}
														{linkIcon && (
															<Icon
																{...linkIcon}
															/>
														)}
													</WrapLink>
												</li>
											),
										)}
									</ul>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
};
export default OverflowNavbar;
