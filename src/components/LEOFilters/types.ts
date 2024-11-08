import { CheckboxProps } from '../Checkbox';
import { DatePickerProps } from '../DatePicker';
import { DropdownInputProps } from '../DropdownInput';
import { InputToggleProps } from '../InputToggle';
import { RadioGroupProps } from '../RadioGroup';
import type { SearchInputProps } from '../SearchInput';
import { SliderInputProps } from '../SliderInput';
import type { TextareaInputProps } from '../TextareaInput';
import type { TextInputProps } from '../TextInput';

export type LEOFilterBase<
	UIControl = unknown,
	ControlProps = unknown,
	DataType = unknown,
> = Omit<
	ControlProps,
	| 'value'
	| 'onChange'
	| 'defaultValue'
	| 'uiControl'
	| 'title'
	| 'checked'
	| 'defaultChecked'
> & {
	uiControl: UIControl;
	title?: string;
	value?: DataType;
	onChange?:
		| ((value: DataType) => void)
		| React.Dispatch<React.SetStateAction<DataType>>;
};

export type LEOFilterCustomControl<
	ControlProps = unknown,
	DataType = unknown,
> = LEOFilterBase<'custom', ControlProps, DataType> & {
	component: React.FC<ControlProps>;
};

export type LEOFilterSearch = LEOFilterBase<
	'search',
	SearchInputProps,
	string
>;

export type LEOFilterText = LEOFilterBase<
	'text',
	TextInputProps,
	string
>;

export type LEOFilterTextarea = LEOFilterBase<
	'textarea',
	TextareaInputProps,
	string
>;

export type LEOFilterSelect = LEOFilterBase<
	'select',
	DropdownInputProps,
	string
>;

export type LEOFilterToggle = LEOFilterBase<
	'toggle',
	InputToggleProps,
	boolean
>;

export type LEOFilterSlider = LEOFilterBase<
	'slider',
	Omit<
		SliderInputProps,
		| 'startingValue'
		| 'endingValue'
		| 'setStartingValue'
		| 'setEndingValue'
	>,
	{
		startingValue: number;
		endingValue: number;
	}
>;

export type LEOFilterCheckbox = LEOFilterBase<
	'checkbox',
	{
		variant?: CheckboxProps['variant'];
	},
	{
		label: string;
		name: string;
		value?: boolean;
	}[]
>;

export type LEOFilterRadio = LEOFilterBase<
	'radio',
	{
		variant?: RadioGroupProps['variant'];
		groupName: RadioGroupProps['groupName'];
	},
	{
		label: string;
		name: string;
		hint?: string;
		value?: boolean;
	}[]
>;

export type LEOFilterDateRange = LEOFilterBase<
	'daterange',
	Omit<
		DatePickerProps,
		'startDate' | 'setStartDate' | 'endDate' | 'setEndDate'
	>,
	{
		startDate?: string;
		endDate?: string;
	}
>;

export type LEOFilter = NonNullable<
	| LEOFilterCustomControl
	| LEOFilterSearch
	| LEOFilterText
	| LEOFilterTextarea
	| LEOFilterSelect
	| LEOFilterToggle
	| LEOFilterSlider
	| LEOFilterCheckbox
	| LEOFilterRadio
	| LEOFilterDateRange
>;
