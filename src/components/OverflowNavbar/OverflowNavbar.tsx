import React, { useState, useRef, useLayoutEffect, createRef, useCallback, forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Button, { type ButtonProps } from '../Button';
import { NavCollectionType } from '../../types/collections/NavigationCollectionType';
import { usePopover, useBoundingClientRect } from '../../hooks';
import type { PopoverArgs } from '../../hooks/usePopover/usePopover';
import { LinkAsset, WrapLink } from '../Link';
import Icon, { IconProps } from '../Icon';
import styles from './OverflowNavbar.module.css';

export type OverflowNavbarProps = {
	/**
	 * An array of navaigation links from a collection.
	 */
	navLinks: NavCollectionType[];
	/**
	 * Props for the popover trigger button.
	 */
	buttonProps?: ButtonProps;
	/**
	 * The text to display in the popover trigger button.
	 */
	buttonText?: string;
	/**
	 * The position args for the popover.
	 */
	popoverPositionArgs?: PopoverArgs;
	/**
	 * The icon to display after the nav links.
	 */
	linkIcon?: IconProps;
	/**
	 * The gap to account for in the navigation calculation for handling overflow.
	 */
	navLinkGap?: number;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * Non-primary navigation that will show links and a popup with any overflow links.
 */
const OverflowNavbar = forwardRef<HTMLDivElement, OverflowNavbarProps>(
  function OverflowNavbar({
    navLinks,
    popoverPositionArgs,
    buttonProps = { size: 'large', variant: 'primary' },
    buttonText,
    linkIcon,
		navLinkGap,
    className = '',
    ...otherProps
  }, ref) {
    const classes = getClasses({
      classes: ['overflow-navbar', ...className.trim().split(' ')],
      cssModules: [styles],
    });
    const [visibleLinks, setVisibleLinks] = useState<NavCollectionType[]>(navLinks);
    const [overflowLinks, setOverflowLinks] =	useState<NavCollectionType[]>(navLinks);

    const clientRef = useRef<HTMLDivElement>(null);
    const instanceRef = (ref || clientRef) as React.RefObject<HTMLDivElement>;
    const listRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLSpanElement>(null);
		const liRefs = useRef(navLinks.map(() => createRef<HTMLLIElement>()));
    const clientBounds = useBoundingClientRect(instanceRef);
		const NAV_GAP = navLinkGap || 20;

		console.log({ titleRef });
		const updateLinks = useCallback(() => {
			const visible: NavCollectionType[] = [];
			const overflow: NavCollectionType[] = [];
			if (
				listRef.current &&
				titleRef.current &&
				clientBounds &&
				clientBounds?.width > 600
			) {
				const containerWidth = listRef.current.offsetWidth - NAV_GAP;
				let totalWidth = 0;

				navLinks.forEach((_, index) => {
					const linkEl = liRefs.current[index].current as HTMLLIElement;
					if (linkEl) {
						const linkWidth = linkEl?.offsetWidth || 0;
						const linkWidthGap = linkWidth + NAV_GAP;
						if (
							totalWidth + linkWidthGap <=
								containerWidth &&
							overflow.length === 0
						) {
							visible.push(navLinks[index]);
							totalWidth += linkWidthGap;
						} else {
							overflow.push(navLinks[index]);
						}
					}
				});
				setVisibleLinks(visible);
				setOverflowLinks(overflow);
			} else {
				setVisibleLinks([]);
				setOverflowLinks(navLinks);
			}
		}, [navLinks, clientBounds, NAV_GAP, listRef]);

		useLayoutEffect(() => {
			updateLinks();
			const resizeHandler = () => {
				updateLinks();
			};

			window.addEventListener('resize', resizeHandler);
			return () =>
				window.removeEventListener('resize', resizeHandler);
		}, [updateLinks]);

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
						gap: 32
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

  return (
		<ErrorBoundary name='Overflow Navbar'>
			<div
				ref={instanceRef}
				className={classes}
				{...otherProps}
			>
				<div className={styles['visible-wrapper']}>
					<span ref={titleRef} className={styles.title}>Blog Categories: </span>
					<div
						ref={listRef}
						className={styles['visible-list']}
					>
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
												index >= visibleLinks.length
													? -1
													: 0
											}
											link={navLink.link as LinkAsset}
										>
											{navLink.title}
											{linkIcon && (
												<Icon {...linkIcon} />
											)}
										</WrapLink>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
				{overflowLinks && (
					<div className={styles['overflow-wrapper']}>
						<Button
							className={`${styles['trigger-button']} ${
								overflowLinks.length > 0
									? styles.visible
									: styles.hidden
							}`}
							{...trigger}
							{...buttonProps}
						>
							{buttonText}
						</Button>
						<div
							className={styles['overflow-content']}
							{...popover}
						>
							<PopoverStyles />
							<Button
								className={styles['close-button']}
								size='medium'
								variant='secondaryGray'
								aria-label='Close '
								endIcon={{
									name: 'close',
									appearance: 'regular',
									iconSize: 'md',
									widthType: 'fixed',
								}}
								popovertarget={id}
							/>
							<div className={styles['overflow-list']}>
								<ul className={styles.overflow}>
									{overflowLinks.map((navLink) => (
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
									))}
								</ul>
							</div>
						</div>
					</div>
				)}
			</div>
		</ErrorBoundary>
  );
  },
);

export default OverflowNavbar;
