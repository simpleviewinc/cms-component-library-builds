import React, {
	useEffect,
	useRef,
	forwardRef,
	useCallback,
	ReactElement,
} from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import ExitButton from '../ExitButton';
import LightboxSlider from '../LightboxSlider';
import LightboxVideo from '../LightboxVideo';
import styles from './Lightbox.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LightboxProps = {
	/**
	 * The open status of the lightbox.
	 */
	isOpen: boolean | boolean[];
	/**
	 * The state setter of the open status.
	 */
	setIsOpen: React.Dispatch<
		React.SetStateAction<boolean | boolean[]>
	>;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDialogElement>;

/**
 * Lightbox will display supplied children as a dialog popup that fills the screen. Intended to be used in conjunction with the Lightbox Button as a trigger.
 */

const Lightbox = forwardRef<HTMLDialogElement, LightboxProps>(
	function Lightbox(
		{ isOpen, setIsOpen, className = '', children, ...args },
		ref,
	) {
		const pointer = useRef({ x: 0, y: 0 });

		const dialogRef = useRef<HTMLDialogElement>(null);
		const instanceRef = (ref ||
			dialogRef) as React.RefObject<HTMLDialogElement>;

		let LightboxIsOpenProps: { isOpen: boolean | boolean[] };

		// Determine if the specific child component is present
		React.Children.forEach(children, (child) => {
			if (
				(child as ReactElement).type === LightboxSlider ||
				(child as ReactElement).type === LightboxVideo
			) {
				LightboxIsOpenProps = { isOpen };
			}
		});

		const handleKeyDown = useCallback(
			(event: KeyboardEvent) => {
				if (isOpen && event.key === 'Escape') {
					event.preventDefault();
					setIsOpen(false);
				}
			},
			[isOpen, setIsOpen],
		);

		useEffect(() => {
			function toggleModal() {
				if (!instanceRef.current) return;
				if (isOpen) {
					instanceRef.current?.showModal();
					document.addEventListener('keydown', handleKeyDown);

					if (Array.isArray(isOpen)) {
						// Focus the close button when the dialog is opened
						const closeButton =
							instanceRef.current?.querySelector(
								'button[aria-label="Close Modal Button"]',
							);
						if (
							closeButton instanceof HTMLElement &&
							closeButton.focus
						) {
							closeButton.focus();
						}
					}
				} else {
					instanceRef.current?.close();
					document.removeEventListener(
						'keydown',
						handleKeyDown,
					);
				}
			}
			toggleModal();

			// NOTE: Workaround for Chrome bug -----------------------------------------
			// Bug report: https://bugs.chromium.org/p/chromium/issues/detail?id=1479494
			function handleFullscreenChange() {
				if (document.fullscreenElement && isOpen) {
					instanceRef.current?.close();
					document.removeEventListener(
						'keydown',
						handleKeyDown,
					);
				} else if (!document.fullscreenElement && isOpen) {
					instanceRef.current?.showModal();
					document.addEventListener('keydown', handleKeyDown);
				}
			}
			document.addEventListener(
				'fullscreenchange',
				handleFullscreenChange,
			);
			// --------------------------------------------------------------------------

			return () => {
				document.removeEventListener('keydown', handleKeyDown);
				document.removeEventListener(
					'fullscreenchange',
					handleFullscreenChange,
				);
			};
		}, [instanceRef, isOpen, handleKeyDown]);

		const classes = getClasses({
			classes: [
				'lightbox',
				'modal',
				isOpen ? 'open' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Lightbox'>
				{isOpen && (
					<dialog
						className={classes}
						ref={instanceRef}
						{...args}
						role='presentation'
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
								setIsOpen(false);
							}
						}}
					>
						<div className={styles.inner}>
							<form method='dialog'>
								<ExitButton
									className={
										styles['lightbox-exit-button']
									}
									label='Close Modal Button'
									autoFocus
									onClick={() => setIsOpen(false)}
									aria-hidden={!isOpen}
									disabled={!isOpen}
								/>
							</form>
							<div className={styles['inner-inner']}>
								<div
									className={styles['inner-wrapper']}
									aria-label='Content Wrapper'
									aria-hidden
									onClick={(event) =>
										event.stopPropagation()
									}
								>
									{React.Children.map(
										children,
										(child) => {
											if (
												(child as ReactElement)
													.type ===
													LightboxSlider ||
												(child as ReactElement)
													.type ===
													LightboxVideo
											) {
												return React.cloneElement(
													child as ReactElement,
													LightboxIsOpenProps,
												);
											}
											return child;
										},
									)}
								</div>
							</div>
						</div>
					</dialog>
				)}
			</ErrorBoundary>
		);
	},
);

export default Lightbox;
