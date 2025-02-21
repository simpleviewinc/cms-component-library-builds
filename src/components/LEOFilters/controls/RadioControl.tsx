import React from 'react';
import type { LEOFilter, LEOFilterRadio } from '../types';
import RadioGroup from '../../RadioGroup';
import RadioButton from '../../RadioButton';

const RadioControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	clearable,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterRadio,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const valuesArg = value as LEOFilterRadio['value'];
	const handler = onChange as LEOFilterRadio['onChange'];

	const [values, setValues] = React.useState(valuesArg);
	const isClearedRef = React.useRef(false);

	const clearSelection = () => {
		isClearedRef.current = true;
		const newVals = [...(values || [])].map((val) => ({
			...val,
			value: false,
		}));
		setValues(newVals);
		handler?.(newVals);
	};

	const handleButtonClick = (
		e: React.MouseEvent<HTMLInputElement>,
	) => {
		const selectedButton = e.target as HTMLInputElement;
		isClearedRef.current = false;
		if (
			clearable === true &&
			selectedButton?.ariaChecked === 'true'
		) {
			clearSelection();
		}
	};

	const handleKeyDown = (
		e: React.KeyboardEvent<HTMLInputElement>,
	) => {
		const selectedButton = e.target as HTMLInputElement;
		isClearedRef.current = false;
		if (e.key === ' ' || e.key === 'Enter') {
			e.preventDefault();
			if (
				clearable === true &&
				selectedButton?.ariaChecked === 'true'
			) {
				clearSelection();
			} else {
				const { value: selectedValue } = selectedButton;
				const newVals = [...(values || [])].map((val) => ({
					...val,
					value: val.name === selectedValue || false,
				}));
				setValues(newVals);
				handler?.(newVals);
			}
		}
	};

	const handleChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
		const selectedButton = e.target as HTMLInputElement;
		if (isClearedRef.current === false) {
			const { value: selectedValue } = selectedButton;
			let newVals = values;
			newVals = [...(values || [])].map((val) => ({
				...val,
				value: val.name === selectedValue || false,
			}));
			setValues(newVals);
			handler?.(newVals);
		}
	};

	return (
		<RadioGroup
			{...props}
			onChange={handleChange}
			onClick={handleButtonClick}
			onKeyDown={handleKeyDown}
		>
			{values?.map((item) => (
				<RadioButton
					label={item.label}
					id={item.name}
					value={item.name}
					key={item.name}
					hint={item.hint}
					checked={item.value}
					disabled={item.disabled}
					buttonStartIcon={item.buttonStartIcon}
					buttonEndIcon={item.buttonEndIcon}
				/>
			))}
		</RadioGroup>
	);
};

export default RadioControl;
