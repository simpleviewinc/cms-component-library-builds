import React, {
	forwardRef,
	useState,
	useRef,
	useEffect,
	useCallback,
	useId,
} from 'react';
import { faXmark } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Button, { type ButtonProps } from '../Button';
import Link, { type LinkAsset } from '../Link';
import { useCookies, type CookieType } from '../../hooks';
import Icon, { type IconProps } from '../Icon';
import Image, { ImageType } from '../Image';
import { Text } from '../Text';
import TextInput, { TextInputProps } from '../TextInput';
import styles from './PopupCallout.module.css';

export type PopupCalloutProps = {
	/**
	 * The title of the popup.
	 */
	title?: string;
	/**
	 * The description of the popup.
	 */
	description?: string;
	/**
	 * The image of the popup.
	 */
	image?: ImageType;
	/**
	 * The variant for the button on the popup.
	 */
	buttonVariant?: ButtonProps['variant'];
	/**
	 * The size of the button on the popup
	 */
	buttonSize?: ButtonProps['size'];
	/**
	 * The button text of the popup.
	 */
	buttonText?: string;
	/**
	 * The link for the button on the popup if the button should redirect.This will not be used if `formFields` are used. `onSubmit` will control the button function.
	 */
	buttonLink?: LinkAsset;
	/**
	 * The handler for the form submission button on the popup. Will only be implemented if `formField` is provided.
	 */
	onSubmit?: (event: React.FormEvent) => void;
	/**
	 * The forms fields.
	 */
	formFields?: TextInputProps[];
	/**
	 * Icon override for the button that closes the banner
	 */
	closeIcon?: IconProps;
	/**
	 * The props for the cookie handling.
	 */
	cookieProps: CookieType;
	/**
	 * Set is the popup will show when user is exiting window.
	 */
	showOnExit?: boolean;
	/**
	 * The time delay (in ms) for the popup to display.
	 */
	delayTime?: number;
	/**
	 * Sets the Y threshold for the user to be able to scroll to trigger the popup to display.
	 */
	scrollThreshold?: number;
	/**
	 * An override to forceable view the popup and not set cookies. This works in 'dev' environment only for testing / styling purposes.
	 */
	forcePopupToShow?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDialogElement>;

/**
 * A callout that pops up over the top of a website. Often used to capture subscribe information.
 *
 *
 * Some relevant CSS variables to use for styling:
 * - `--popup-callout-background-color-override` to override the screen background color when the popup is open
 * - `--popup-callout-backdrop-filter-override` to override the screen backdrop-filter, like blur, when the popup is open
 *
 *
 * - `--popup-callout-inner-height-open-override` to override the popup window's height.
 * - `--popup-callout-inner-max-width-override` to override the popup window's max-width.
 * - `--popup-callout-inner-margin-override` to override the popup window's margin.
 * - `--popup-callout-inner-padding-override` to override the popup window's padding.
 * - `--popup-callout-inner-border-override` to override the popup window's border.
 * - `--popup-callout-inner-border-radius-override` to override the popup window's border-radius.
 * - `--popup-callout-inner-top-override` to override the popup window's top.
 * - `--popup-callout-inner-left-override` to override the popup window's left.
 * - `--popup-callout-inner-box-shadow-override` to override the popup window's box-shadow.
 * - `--popup-callout-inner-background-color-override` to override the popup window's background color.
 */
const PopupCallout = forwardRef<HTMLDialogElement, PopupCalloutProps>(
	function PopupCallout(
		{
			cookieProps = {
				name: 'special-alert',
				value: 'true',
				path: '/',
				'max-age': 60 * 60 * 24 * 30, // 30 days
			},
			title,
			description,
			image,
			buttonVariant = 'primary',
			buttonSize = 'medium',
			buttonText = 'Subscribe',
			buttonLink,
			onSubmit,
			formFields,
			closeIcon = {
				def: faXmark,
				iconSize: 'lg',
			},
			showOnExit,
			delayTime = 15000,
			scrollThreshold = 300,
			forcePopupToShow = false,
			className = '',
			...otherProps
		},
		ref,
	) {
		const { getCookie, setCookie } = useCookies();
		const hasSeenPopupCallout = getCookie(cookieProps.name);
		const pointer = useRef({ x: 0, y: 0 });
		const finalDelayTime =
			process.env.NODE_ENV !== 'production' &&
			forcePopupToShow === true
				? 0
				: delayTime;
		const [forcePopup, setForcePopup] = useState(false);
		const [isOpen, setIsOpen] = useState(forcePopup);
		const [isShortViewport, setIsShortViewport] = useState(false);
		const [isMouseMovingToClose, setIsMouseMovingToClose] =
			useState(false);
		const dialogRef = useRef<HTMLDialogElement>(null);
		const instanceRef = (ref ||
			dialogRef) as React.RefObject<HTMLDialogElement>;

		const ID = useId();

		const closeAndDismissCallout = useCallback(() => {
			setCookie({
				name: cookieProps.name,
				value: cookieProps.value,
				path: cookieProps.path,
				'max-age': cookieProps['max-age'],
			});
			if (forcePopup !== true) {
				setIsOpen(false);
			}
		}, [cookieProps, forcePopup, setCookie]);

		useEffect(() => {
			if (
				process.env.NODE_ENV !== 'production' &&
				forcePopupToShow === true
			) {
				setForcePopup(true);
			} else {
				setForcePopup(false);
			}
		}, [forcePopupToShow]);

		useEffect(() => {
			const handleScroll = () => {
				if (
					!hasSeenPopupCallout &&
					window.scrollY >= scrollThreshold
				) {
					setIsOpen(true);
				}
			};
			window.addEventListener('scroll', handleScroll);

			return () => {
				window.removeEventListener('scroll', handleScroll);
			};
		}, [hasSeenPopupCallout, scrollThreshold]);

		useEffect(() => {
			const handleMouseLeave = (e: MouseEvent) => {
				if (e.clientY <= 0) {
					setIsMouseMovingToClose(true);
				}
			};
			if (!hasSeenPopupCallout) {
				document.addEventListener(
					'mouseleave',
					handleMouseLeave,
				);
			}

			return () => {
				document.removeEventListener(
					'mouseleave',
					handleMouseLeave,
				);
			};
		}, [hasSeenPopupCallout]);

		useEffect(() => {
			const handleKeyDown = (e: KeyboardEvent) => {
				if (isOpen && e.key === 'Escape') {
					e.preventDefault();
					closeAndDismissCallout();
				}
			};
			if (!hasSeenPopupCallout && isOpen) {
				document.addEventListener('keydown', handleKeyDown);
			}

			return () => {
				document.removeEventListener('keydown', handleKeyDown);
			};
		}, [hasSeenPopupCallout, isOpen, closeAndDismissCallout]);

		useEffect(() => {
			if (showOnExit === true && isMouseMovingToClose === true) {
				setIsOpen(true);
				return () => {};
			}
			const timer = setTimeout(() => {
				setIsOpen(true);
			}, finalDelayTime);

			return () => clearTimeout(timer);
		}, [showOnExit, isMouseMovingToClose, finalDelayTime]);

		useEffect(() => {
			const checkViewportHeight = () => {
				setIsShortViewport(window.innerHeight < 400);
			};
			checkViewportHeight();

			window.addEventListener('resize', checkViewportHeight);

			return () =>
				window.removeEventListener(
					'resize',
					checkViewportHeight,
				);
		}, []);

		// if the popuot callout has been seen, no need to load anything else.
		if (hasSeenPopupCallout && forcePopup !== true) {
			return <div />;
		}

		const classes = getClasses({
			classes: [
				'popup-callout',
				isOpen || forcePopup ? 'open' : '',
				formFields ? 'form' : '',
				isShortViewport ? 'short' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const handleFormSubmit = (e: React.FormEvent) => {
			e.preventDefault();
			onSubmit?.(e);
			closeAndDismissCallout();
		};

		return (
			<ErrorBoundary name='Popup Callout'>
				{(isOpen || forcePopup) && (
					<dialog
						ref={instanceRef}
						className={classes}
						role='presentation'
						aria-labelledby={`${ID}-title`}
						aria-describedby={`${ID}-description`}
						{...otherProps}
						onMouseDown={(e) => {
							pointer.current = {
								x: e.clientX,
								y: e.clientY,
							};
						}}
						onMouseUp={(e) => {
							const { x, y } = pointer.current;
							if (
								Math.abs(e.clientX - x) < 10 &&
								Math.abs(e.clientY - y) < 10 &&
								e.target === e?.currentTarget
							) {
								closeAndDismissCallout();
							}
						}}
					>
						<div className={styles.inner}>
							<form method='dialog'>
								<button
									className={
										styles[
											'popup-callout-exit-button'
										]
									}
									aria-label='Close popup'
									onClick={closeAndDismissCallout}
									aria-hidden={!isOpen}
									disabled={!isOpen}
								>
									<Icon {...closeIcon} />
								</button>
							</form>
							<div className={styles.content}>
								<div className={styles.header}>
									{image && <Image {...image} />}
									<h3
										className={styles.title}
										id={`${ID}-title`}
									>
										{title}
									</h3>
								</div>
								<div
									className={styles['inner-content']}
								>
									{description && (
										<div
											className={
												styles.description
											}
										>
											<Text
												className={
													styles.description
												}
												id={`${ID}-description`}
												variant='bodySm'
												weight='regular'
											>
												{description}
											</Text>
										</div>
									)}
									{formFields && (
										<div className={styles.form}>
											<div
												className={
													styles[
														'newsletter-signup'
													]
												}
											>
												<form
													onSubmit={(e) =>
														handleFormSubmit(
															e,
														)
													}
												>
													<div
														className={
															styles[
																'form-group'
															]
														}
													>
														{formFields.map(
															(field) => (
																<TextInput
																	key={
																		field.name
																	}
																	{...field}
																/>
															),
														)}
														<Button
															className={
																styles[
																	'popup-callout-submit-button'
																]
															}
															type='submit'
															aria-label={
																buttonText ||
																'Subscribe'
															}
															variant={
																buttonVariant
															}
															size={
																buttonSize
															}
														>
															{buttonText ||
																'Subscribe'}
														</Button>
													</div>
												</form>
											</div>
										</div>
									)}
								</div>
								{!formFields && buttonLink && (
									<Link
										onClick={closeAndDismissCallout}
										to={buttonLink}
										className={
											styles['popup-callout-link']
										}
									>
										<Button
											className={
												styles[
													'popup-callout-link-button'
												]
											}
											aria-label={
												buttonText ||
												'Subscribe'
											}
											variant={buttonVariant}
											size={buttonSize}
										>
											{buttonText || 'Subscribe'}
										</Button>
									</Link>
								)}
							</div>
						</div>
					</dialog>
				)}
			</ErrorBoundary>
		);
	},
);

export default PopupCallout;
