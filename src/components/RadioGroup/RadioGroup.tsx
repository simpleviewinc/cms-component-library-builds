import React, {
	useState,
	useEffect,
	cloneElement,
	isValidElement,
} from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { ButtonProps } from '../Button';
import { RadioButtonProps } from '../RadioButton';
import ErrorBoundary from '../ErrorBoundary';
import styles from './RadioGroup.module.css';

export type RadioGroupProps = {
	/**
	 * Sets the name for the group.
	 */
	groupName: string;
	/**
	 * Sets the look of the radio button.
	 */
	variant?: RadioButtonProps['variant'];
	/**
	 * Sets the size of the radio button. The medium size is only viable with the `button` variant and will default to 'sm' if selected with the `default` variant.
	 */
	sizeVariant?: RadioButtonProps['sizeVariant'];
	/**
	 * Sets the default radio button to be selected based off it's value.
	 */
	defaultSelectionValue?: string;
	/**
	 * Sets the look of the button uses as the radio button.
	 */
	buttonVariant?: ButtonProps['variant'];
	/**
	 * Allows the radio buttons to remove selections when the active radio button is clicked (will act like a toggle).
	 */
	clearable?: boolean;
} & SVComponentWithChildrenAndRef;

/**
 * The `RadioGroup` component is intended to accept `RadioButton` components.
 */
const RadioGroup = ({
	sizeVariant = 'sm',
	variant = 'default',
	groupName,
	defaultSelectionValue = '',
	onChange,
	onClick,
	onKeyDown,
	buttonVariant = 'secondaryGray',
	clearable = false,
	className = '',
	children,
	ref,
	...props
}: RadioGroupProps) => {
	const classes = getClasses({
		classes: [
			'radio-group',
			variant,
			sizeVariant,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	// handle possible bad data
	const radioName = groupName || `radio-input-${Math.random()}`;

	if (process.env.NODE_ENV !== 'production') {
		if (!groupName) {
			// eslint-disable-next-line no-console
			console.warn(
				`The RadioGroup component requires a name prop and was not provided one. The following name has been provided: ${radioName}.`,
			);
		}
	}

	const [selectedButton, setSelectedButton] = useState(
		defaultSelectionValue,
	);

	useEffect(() => {
		setSelectedButton(defaultSelectionValue);
	}, [defaultSelectionValue, setSelectedButton]);

	const handleButtonChange = (
		e: React.ChangeEvent<HTMLInputElement>,
	) => {
		const selectedValue = e.currentTarget?.value || e.target.value;
		setSelectedButton(selectedValue);
	};

	const handleButtonClick = (
		e: React.SyntheticEvent<HTMLInputElement>,
	) => {
		const clickedButton = e.target as HTMLInputElement;
		if (clearable === true && clickedButton?.checked === true) {
			setSelectedButton('');
		}
	};

	const handleKeyDown = (
		e: React.KeyboardEvent<HTMLInputElement>,
	) => {
		const clickedButton = e.target as HTMLInputElement;
		if (e.key === ' ' || e.key === 'Enter') {
			e.preventDefault();
			if (clearable === true && clickedButton?.checked === true) {
				setSelectedButton('');
			} else {
				setSelectedButton(clickedButton.value);
			}
		}
	};

	const clonedChildren = React.Children.map(children, (child) => {
		if (
			isValidElement<
				Partial<RadioButtonProps> & {
					children?: React.ReactNode;
				}
			>(child)
		) {
			if (
				child.type === React.Fragment &&
				React.Children.count(child) === 1
			) {
				return React.Children.map(child.props.children, (c) => {
					if (isValidElement<Partial<RadioButtonProps>>(c)) {
						return cloneElement(c, {
							variant,
							sizeVariant,
							buttonVariant,
							name: radioName,
							checked:
								c.props.checked === true ||
								c.props.value === selectedButton,
							onClick: onClick || handleButtonClick,
							onKeyDown: onKeyDown || handleKeyDown,
							onChange: onChange || handleButtonChange,
						});
					}
					return c;
				});
			}
			return cloneElement(child, {
				variant,
				sizeVariant,
				buttonVariant,
				name: radioName,
				checked:
					child.props.checked === true ||
					child.props.value === selectedButton,
				onClick: onClick || handleButtonClick,
				onKeyDown: onKeyDown || handleKeyDown,
				onChange: onChange || handleButtonChange,
			});
		}
		return child;
	});

	return (
		<ErrorBoundary name='Radio Group'>
			<div
				ref={ref}
				className={classes}
				{...props}
				role='radiogroup'
			>
				{clonedChildren}
			</div>
		</ErrorBoundary>
	);
};

export default RadioGroup;
