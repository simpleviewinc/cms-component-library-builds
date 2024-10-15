import React, {
	forwardRef,
	useState,
	useEffect,
	useRef,
	useMemo,
	lazy,
	Suspense,
} from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './SliderInput.module.css';

export type SliderInputProps = {
	/**
	 * The size of the text input field (not the font size, just the input field itself), defaults to `sm`
	 */
	variant?: 'none' | 'bottom' | 'top-floating';
	/**
	 * Label for the input field
	 */
	label: string;
	/**
	 * The name attribute of the starting input element
	 */
	startName: string;
	/**
	 * The name attribute of the ending input element
	 */
	endName: string;
	/**
	 * The minimum value on the slider
	 */
	min?: number;
	/**
	 * The maximum value on the slider
	 */
	max?: number;
	/**
	 * The increment / decrement amount (or step size) between each selectable value on the slider
	 */
	step?: number;
	/**
	 * Character to append to the beginning of the slider properties. i.e. $
	 */
	prefix?: string;
	/**
	 * Character to append to the end of the slider properties. i.e. %
	 */
	suffix?: string;
	/**
	 * The hint text displayed below the input field
	 */
	hint?: string;
	/**
	 * The initial value of the first slider position
	 */
	startingValue?: number;
	/**
	 * The initial value of the second slider position
	 */
	endingValue?: number;
	/**
	 * The minimum distance between the two slider thumbs.
	 */
	minGap?: number;
	/**
	 * Sets the label to display or be screen reader only.
	 */
	showLabel?: boolean;
	/**
	 * Sets the starting value of the input in a controlled manner i.e. a stateful parent component. This will override the 'startingValue' property.
	 */
	controlledStartingValue?: number;
	/**
	 * Sets the ending value of the input in a controlled manner i.e. a stateful parent component This will override the 'endingValue' property.
	 */
	controlledEndingValue?: number;
	/**
	 * Show or hide the input fields for the max and min values.
	 */
	showInputs?: boolean;
	/**
	 * If `showInput` is set to true, this will display a label for the min input.
	 */
	minInputText?: string;
	/**
	 * If `showInput` is set to true, this will display a label for the max input.
	 */
	maxInputText?: string;
	/**
	 * A setState callback function to set the value of the first slider thumb.
	 */
	setStartingValue?: React.Dispatch<React.SetStateAction<number>>;
	/**
	 * A setState callback function to set the value of the second slider thumb.
	 */
	setEndingValue?: React.Dispatch<React.SetStateAction<number>>;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * Slider Inputs allow users to select a range of data points. They’re useful for dynamic filtering of data.
 *
 * All native `input` props passed in will be applied to the input element
 */

const SliderInput = forwardRef<HTMLDivElement, SliderInputProps>(
	function SliderInput(
		{
			id,
			label,
			startName,
			endName,
			variant = 'none',
			min = '0',
			max = '100',
			startingValue = 0,
			endingValue = 100,
			prefix = '',
			suffix = '',
			hint,
			className = '',
			minGap = 20,
			step = 1,
			showLabel = true,
			controlledStartingValue,
			controlledEndingValue,
			showInputs,
			maxInputText = '',
			minInputText = '',
			setStartingValue,
			setEndingValue,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'slider-input',
				variant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const ID = id || `slider-input-${Math.random()}`;
		const STARTNAME = startName || `${ID}-minimum`;
		const ENDNAME = endName || `${ID}-maximum`;
		const MAX = typeof max === 'number' ? max : Number(max);
		const MIN = typeof min === 'number' ? min : Number(min);
		let END = endingValue;
		let START = startingValue;

		if (process.env.NODE_ENV !== 'production') {
			if (!label) {
				// eslint-disable-next-line no-console
				console.error(
					'You must provide a `label` prop to the SliderInput component.',
				);
			}
			if (!id) {
				// eslint-disable-next-line no-console
				console.error(
					`An 'id' prop must be provided to the SliderInput component. id has been set to a generic ID: ${ID}.`,
				);
			}
			if (!startName) {
				// eslint-disable-next-line no-console
				console.error(
					`You must provide a 'startName' prop to the SliderInput component. startName has been set to: ${STARTNAME}.`,
				);
			}
			if (!endName) {
				// eslint-disable-next-line no-console
				console.error(
					`You must provide a 'endName' prop to the SliderInput component. endName has been set to: ${ENDNAME}.`,
				);
			}
			if (endingValue > MAX) {
				END = MAX;
				// eslint-disable-next-line no-console
				console.error(
					`The endingValue cannot be greater than the max value. endingValue has been set to ${END}.`,
				);
			}
			if (startingValue < MIN) {
				START = MIN;
				// eslint-disable-next-line no-console
				console.error(
					`The startingValue cannot be less than the min value. startingValue has been set to ${START}.`,
				);
			}
			if (MAX < MIN) {
				// eslint-disable-next-line no-console
				console.error(
					`The min value must be less than the max value.`,
				);
			}
		}

		const SliderNumberInput = useMemo(() => {
			return lazy(
				() => import('./lib/SliderNumberInput'),
			);
		}, []);

		const slider1Ref = useRef<HTMLInputElement>(null);
		const slider2Ref = useRef<HTMLInputElement>(null);
		const topStartTooltipRef = useRef<HTMLDivElement>(null);
		const topEndTooltipRef = useRef<HTMLDivElement>(null);
		const bottomStartTooltipRef = useRef<HTMLDivElement>(null);
		const bottomEndTooltipRef = useRef<HTMLDivElement>(null);

		const [startValue, setStartValue] = useState(
			controlledStartingValue || START,
		);
		const [endValue, setEndValue] = useState(
			controlledEndingValue || END,
		);
		const [startTooltipWidth, setStartTooltipWidth] = useState(0);
		const [endTooltipWidth, setEndTooltipWidth] = useState(0);

		useEffect(() => {
			if (controlledStartingValue !== undefined) {
				setStartValue(controlledStartingValue);
			}
			if (controlledEndingValue !== undefined) {
				setEndValue(controlledEndingValue);
			}
		}, [controlledStartingValue, controlledEndingValue]);

		useEffect(() => {
			const startTooltip =
				topStartTooltipRef.current ||
				bottomStartTooltipRef.current;
			const endTooltip =
				topEndTooltipRef.current || bottomEndTooltipRef.current;
			if (startTooltip && endTooltip) {
				setStartTooltipWidth(
					startTooltip.getBoundingClientRect().width,
				);
				setEndTooltipWidth(
					endTooltip.getBoundingClientRect().width,
				);
			}
		}, [startValue, endValue]);

		const handleStartChange = (
			e: React.ChangeEvent<HTMLInputElement>,
		) => {
			const newStartValue = Number(e.target?.value);
			const newEndValue = newStartValue + minGap;

			if (newEndValue <= endValue) {
				setStartValue(newStartValue);
				if (setStartingValue) {
					setStartingValue(newStartValue);
				}
			} else {
				const adjustedStartValue = endValue - minGap;
				setStartValue(adjustedStartValue);
				if (setStartingValue) {
					setStartingValue(adjustedStartValue);
				}
				if (setEndingValue) {
					setEndingValue(endValue);
				}
			}
		};

		const handleEndChange = (
			e: React.ChangeEvent<HTMLInputElement>,
		) => {
			const newEndValue = Number(e.target?.value);
			const newStartValue = newEndValue - minGap;
			if (newEndValue > MAX) {
				setEndValue(MAX);
				if (setEndingValue) {
					setEndingValue(MAX);
				}
			} else if (newStartValue >= startValue) {
				setEndValue(newEndValue);
				if (setEndingValue) {
					setEndingValue(newEndValue);
				}
			} else {
				const adjustedEndValue = startValue + minGap;
				setEndValue(adjustedEndValue);
				if (setEndingValue) {
					setEndingValue(adjustedEndValue);
				}
			}
		};

		const startTooltipPlacement =
			((startValue - MIN) * 100) / (MAX - MIN);
		const thumbSize = 24;
		const endTooltipPlacement =
			((MAX - endValue) * 100) / (MAX - MIN);

		// styling to correct tooltip and label positioning in relation to slider thumbs.
		const styleTopStart = {
			left: `calc(${startTooltipPlacement}% + (${
				thumbSize / 2 -
				startTooltipWidth / 2 -
				startTooltipPlacement * 0.25
			}px))`,
		};

		const styleTopEnd = {
			right: `calc(${endTooltipPlacement}% + (${
				thumbSize / 2 -
				endTooltipWidth / 2 -
				endTooltipPlacement * 0.25
			}px))`,
		};

		const styleBottomStart = {
			left: `calc(${startTooltipPlacement}% + (${
				1 - startTooltipPlacement * 0.25
			}px))`,
		};

		const styleBottomEnd = {
			right: `calc(${endTooltipPlacement}% + (${
				1 - endTooltipPlacement * 0.25
			}px))`,
		};

		return (
			<ErrorBoundary name='SliderInput'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<div
						id={ID}
						className={showLabel ? styles.label : 'sr-only'}
					>
						{label}
					</div>
					<div
						className={styles['slider-wrapper']}
						role='group'
						aria-labelledby={ID}
					>
						<div className={styles['slider-track']} />
						<div
							className={styles['inactive-track1']}
							style={{
								width: `calc(${
									((startValue - MIN) / (MAX - MIN)) *
									100
								}%)`,
							}}
						/>
						<div
							className={styles['inactive-track2']}
							style={{
								width: `calc(${
									((MAX - endValue) / (MAX - MIN)) *
									100
								}%)`,
							}}
						/>

						<div className={styles['slider1-wrapper']}>
							{variant === 'top-floating' && (
								<div
									className={
										styles['tooltip-wrapper']
									}
									style={styleTopStart}
								>
									<span
										ref={topStartTooltipRef}
										className={
											styles['tooltip-label1']
										}
									>
										{prefix}
										{startValue}
										{suffix}
									</span>
								</div>
							)}
							<label
								htmlFor={`${ID}-1`}
								className='sr-only'
							>
								{`${label} for the minimum`}
							</label>
							<input
								ref={slider1Ref}
								name={STARTNAME}
								type='range'
								step={step}
								min={min}
								max={max}
								value={startValue}
								onChange={handleStartChange}
								aria-valuenow={startValue}
								aria-valuetext={`${prefix} ${startValue} ${suffix}`}
								aria-valuemin={MIN}
								aria-valuemax={MAX}
								id={`${ID}-1`}
								aria-describedby={
									hint ? `${ID}-hinttext` : undefined
								}
							/>
							{variant === 'bottom' && (
								<span
									ref={bottomStartTooltipRef}
									className={
										styles['bottom-thumb-label1']
									}
									style={styleBottomStart}
								>
									{prefix}
									{startValue}
									{suffix}
								</span>
							)}
						</div>
						<div className={styles['slider2-wrapper']}>
							{variant === 'top-floating' && (
								<div
									className={
										styles['tooltip-wrapper']
									}
									style={styleTopEnd}
								>
									<span
										ref={topEndTooltipRef}
										className={
											styles['tooltip-label2']
										}
									>
										{prefix}
										{endValue}
										{suffix}
									</span>
								</div>
							)}
							<label
								htmlFor={`${ID}-2`}
								className='sr-only'
							>
								{`${label} for the maximum`}
							</label>
							<input
								ref={slider2Ref}
								name={ENDNAME}
								type='range'
								step={step}
								min={min}
								max={max}
								value={endValue}
								onChange={handleEndChange}
								aria-valuenow={endValue}
								aria-valuetext={`${prefix} ${endValue} ${suffix}`}
								aria-valuemin={MIN}
								aria-valuemax={MAX}
								id={`${ID}-2`}
								aria-describedby={
									hint ? `${ID}-hinttext` : undefined
								}
							/>
							{variant === 'bottom' && (
								<span
									ref={bottomEndTooltipRef}
									className={
										styles['bottom-thumb-label2']
									}
									style={styleBottomEnd}
								>
									{prefix}
									{endValue}
									{suffix}
								</span>
							)}
						</div>
					</div>
					{!!hint && (
						<span
							id={`${ID}-hinttext`}
							className={`${styles.hint} ${
								variant === 'bottom' && styles.bottom
							}`}
						>
							{hint}
						</span>
					)}
					{!!showInputs && (
						<div className={styles['input-wrapper']}>
							<Suspense fallback={<div />}>
								<SliderNumberInput
									labelHidden={minInputText === ''}
									label={minInputText}
									type='number'
									step={step}
									min={MIN}
									max={MAX}
									value={startValue}
									aria-valuenow={startValue}
									aria-label={`${prefix} ${startValue} ${suffix}`}
									aria-valuetext={`${prefix} ${startValue} ${suffix}`}
									aria-valuemin={MIN}
									aria-valuemax={MAX}
									prefix={prefix}
									suffix={suffix}
									name={`${ID}-min-number-input`}
									id={`${ID}-min-number-input`}
									onBlur={(e) => {
										handleStartChange(e);
									}}
									onChange={(e) => {
										setStartValue(
											parseFloat(e.target.value),
										);
									}}
								/>
								<SliderNumberInput
									labelHidden={maxInputText === ''}
									label={maxInputText}
									type='number'
									step={step}
									min={MIN}
									max={MAX}
									value={endValue}
									aria-valuenow={endValue}
									aria-label={`${prefix} ${endValue} ${suffix}`}
									aria-valuetext={`${prefix} ${endValue} ${suffix}`}
									aria-valuemin={MIN}
									aria-valuemax={MAX}
									prefix={prefix}
									suffix={suffix}
									name={`${ID}-max-number-input`}
									id={`${ID}-max-number-input`}
									onBlur={(e) => {
										handleEndChange(e);
									}}
									onChange={(e) => {
										setEndValue(
											parseFloat(e.target.value),
										);
									}}
								/>
							</Suspense>
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default SliderInput;
