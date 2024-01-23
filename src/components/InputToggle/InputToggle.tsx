import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { useToggle } from '../../hooks';
import styles from './InputToggle.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type InputToggleProps = {
	/**
	 * Sets the size of the toggle.
	 */
	size?: 'small' | 'large';
	/**
	 * Sets the initial state of the toggle.
	 */
	initialState?: boolean;
	/**
	 * Sets the label title text.
	 */
	labelTitle?: string;
	/**
	 * Sets the label body text.
	 */
	labelBody?: string;
	/**
	 * Sets the unique id and name of the toggle.
	 */
	idName: string;
	/**
	 * Boolean to disable the user interacting with the toggle.
	 */
	disabled?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const InputToggle = forwardRef<HTMLDivElement, InputToggleProps>(
	function InputToggle(
		{
			size = 'small',
			idName,
			labelTitle,
			labelBody,
			initialState = false,
			disabled = false,
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['toggle', size, ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const [toggleState, toggle] = useToggle(initialState);

		const handleToggle = () => {
			toggle();
		};

		return (
			<ErrorBoundary name='Input Toggle'>
				<div
					ref={ref}
					className={classes}
					aria-label={`${
						labelTitle || labelBody || idName
					} toggle button`}
					{...props}
				>
					<button
						type='button'
						role='switch'
						id={idName}
						aria-checked={toggleState}
						className={styles['toggle-root']}
						onClick={handleToggle}
						data-state={toggleState ? 'on' : 'off'}
						aria-label={toggleState ? 'on' : 'off'}
						disabled={disabled}
					>
						<span
							className={styles['toggle-thumb']}
							data-state={toggleState ? 'on' : 'off'}
						/>
					</button>
					<label htmlFor={idName}>
						<span className={styles['label-title']}>
							{labelTitle}
						</span>
						<span className={styles['label-body']}>
							{labelBody}
						</span>
					</label>
					<input
						type='checkbox'
						aria-hidden='true'
						tabIndex={-1}
						checked={toggleState}
						onChange={handleToggle}
						name={idName}
						style={{
							position: 'absolute',
							pointerEvents: 'none',
							opacity: '0',
							margin: '0px',
							width: '0',
						}}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default InputToggle;
