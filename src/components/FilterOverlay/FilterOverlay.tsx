import React, {
	useRef,
	forwardRef,
	useCallback,
	useEffect,
	useState,
} from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import Icon from '../Icon';
import Button from '../Button';
import ErrorBoundary from '../ErrorBoundary';
import styles from './FilterOverlay.module.css';

export type FilterOverlayProps = {
	/**
	 * A variable to track if the Filter Overlay is open.
	 */
	isOpen: boolean | boolean[];
	/**
	 *  A function that changes the state of isOpen based on a user event, like a click.
	 */
	setIsOpen: React.Dispatch<
		React.SetStateAction<boolean | boolean[]>
	>;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDialogElement>;

/**
 * Filter Overlay is a modal intended to display inputs to be able to filter a set of LEOdata.
 */
const FilterOverlay = forwardRef<HTMLDialogElement, FilterOverlayProps>(
	function FilterOverlay(
		{ isOpen, setIsOpen, className = '', children, ...args },
		ref,
	) {
		const pointer = useRef({ x: 0, y: 0 });

		const closeBtnRef = useRef<HTMLButtonElement | null>(null);
		const dialogRef = useRef<HTMLDialogElement>(null);
		const instanceRef = (ref ||
			dialogRef) as React.RefObject<HTMLDialogElement>;

		const classes = getClasses({
			classes: [
				'filter-modal',
				isOpen ? 'open' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const [fadeTransitionClassName, setFadeTransitionClassName] =
			useState(styles['fade-in']);

		const [clientHeight, setClientHeight] = useState(
			window.innerHeight,
		);

		const handleCloseFilterOverlay = (e: React.MouseEvent) => {
			e.preventDefault();
			setFadeTransitionClassName(styles['fade-out']);
			setTimeout(() => {
				setIsOpen(false);
				setFadeTransitionClassName(styles['fade-in']);
			}, 300);
		};

		const handleKeyDown = useCallback(
			(event: KeyboardEvent) => {
				if (isOpen && event.key === 'Escape') {
					event.preventDefault();
					setFadeTransitionClassName(styles['fade-out']);
					setTimeout(() => {
						setIsOpen(false);
						setFadeTransitionClassName(styles['fade-in']);
					}, 300);
				}
			},
			[isOpen, setIsOpen],
		);

		const handleMouseUp = (
			event: React.MouseEvent<HTMLDialogElement>,
		) => {
			if (!instanceRef.current) return;
			const { x, y } = pointer.current;

			if (
				event.target instanceof HTMLElement &&
				event.target.scrollHeight > event.target.clientHeight &&
				event.clientX >
					window.innerWidth - event.target.clientWidth
			) {
				return; // Click was on the scrollbar, don't close the modal
			}
			if (
				Math.abs(event.clientX - x) < 10 &&
				Math.abs(event.clientY - y) < 10 &&
				event.target === event?.currentTarget
			) {
				setIsOpen(false);
			}
		};

		useEffect(() => {
			function handleResize() {
				setClientHeight(window.innerHeight);
			}
			window.addEventListener('resize', handleResize);

			return () =>
				window.removeEventListener('resize', handleResize);
		}, []);

		useEffect(() => {
			function toggleModal() {
				if (!instanceRef.current) return;
				if (isOpen) {
					instanceRef.current?.showModal();
					document.addEventListener('keydown', handleKeyDown);
					instanceRef.current.addEventListener(
						'transitionend',
						() => {
							if (closeBtnRef.current) {
								closeBtnRef.current.focus(); // Focus the close button when the dialog is opened after CSS transition
							}
						},
						{ once: true },
					);
				} else {
					if (instanceRef.current) {
						instanceRef.current.scrollTop = 0; // Reset the scroll position to the top
					}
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
			function handleFilterOverlayChange() {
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
				handleFilterOverlayChange,
			);
			// --------------------------------------------------------------------------

			return () => {
				document.removeEventListener('keydown', handleKeyDown);
				document.removeEventListener(
					'fullscreenchange',
					handleFilterOverlayChange,
				);
			};
		}, [instanceRef, closeBtnRef, isOpen, handleKeyDown]);

		return (
			<ErrorBoundary name='FilterOverlay'>
				<div
					className={`${styles['filter-wrapper']} ${fadeTransitionClassName}`}
					style={
						isOpen
							? ({
									pointerEvents: 'all',
									'--client-height': `${clientHeight}px`,
							  } as React.CSSProperties)
							: { pointerEvents: 'none' }
					}
				>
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
						onMouseUp={(e) => handleMouseUp(e)}
					>
						<div className={styles['content-wrapper']}>
							<form method='dialog'>
								<Button
									ref={closeBtnRef}
									aria-label='Close Filter Modal Button'
									autoFocus
									variant='inherit'
									onClick={(e) =>
										handleCloseFilterOverlay(e)
									}
								>
									<Icon
										name='times'
										iconSize='md'
										widthType='fixed'
										appearance='solid'
									/>
								</Button>
							</form>
							<div
								className={styles['content-inner']}
								aria-label='Filter Content'
								aria-hidden
								onClick={(event) =>
									event.stopPropagation()
								}
							>
								{children}
							</div>
						</div>
					</dialog>
				</div>
			</ErrorBoundary>
		);
	},
);

export default FilterOverlay;
