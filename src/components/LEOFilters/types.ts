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
> = ControlProps & {
	uiControl: UIControl;
	title: string;
	value?: DataType;
	onChange?:
		| ((value: DataType) => void)
		| React.Dispatch<React.SetStateAction<DataType>>;
};

export type LEOFilterCustomControl<
	ControlProps = unknown,
	DataType = unknown,
> = ControlProps & {
	uiControl: 'custom';
	title: string;
	value?: DataType;
	component: (
		args: ControlProps & { value: DataType },
	) => React.ReactNode;
};

export type LEOFilterLocation = LEOFilterBase<
	'location',
	{
		distance: Omit<
			DropdownInputProps,
			'value' | 'defaultValue' | 'onChange'
		>;
		address: Omit<
			SearchInputProps,
			'value' | 'defaultValue' | 'onChange'
		>;
	},
	{
		distance: string;
		address: string;
	}
>;

export type LEOFilterSearch = LEOFilterBase<
	'search',
	Omit<SearchInputProps, 'value' | 'defaultValue' | 'onChange'>,
	string
>;

export type LEOFilterText = LEOFilterBase<
	'text',
	Omit<TextInputProps, 'value' | 'defaultValue' | 'onChange'>,
	string
>;

export type LEOFilterTextarea = LEOFilterBase<
	'textarea',
	Omit<TextareaInputProps, 'value' | 'defaultValue' | 'onChange'>,
	string
>;

export type LEOFilterSelect = LEOFilterBase<
	'select',
	Omit<DropdownInputProps, 'value' | 'defaultValue' | 'onChange'>,
	string
>;

export type LEOFilterToggle = LEOFilterBase<
	'toggle',
	Omit<InputToggleProps, 'value' | 'defaultValue' | 'onChange'>,
	boolean
>;

export type LEOFilterSlider = LEOFilterBase<
	'slider',
	Omit<
		SliderInputProps,
		| 'value'
		| 'defaultValue'
		| 'onChange'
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
		hint?: string;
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
		| 'value'
		| 'defaultValue'
		| 'onChange'
		| 'startDate'
		| 'setStartDate'
		| 'endDate'
		| 'setEndDate'
	>,
	{
		startDate?: string;
		endDate?: string;
	}
>;

export type LEOFilter = NonNullable<
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	| LEOFilterCustomControl<any, any>
	| LEOFilterSearch
	| LEOFilterText
	| LEOFilterTextarea
	| LEOFilterSelect
	| LEOFilterToggle
	| LEOFilterSlider
	| LEOFilterCheckbox
	| LEOFilterRadio
	| LEOFilterDateRange
	| LEOFilterLocation
>;
