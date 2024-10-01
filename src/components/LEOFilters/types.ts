import { DropdownInputProps } from '../DropdownInput';
import { InputToggleProps } from '../InputToggle';
import type { SearchInputProps } from '../SearchInput';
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
	onChange: (
		value: DataType,
	) => void | React.Dispatch<React.SetStateAction<DataType>>;
};

export type LEOFilterSearch = LEOFilterBase<
	'search',
	Omit<SearchInputProps, 'value' | 'onChange'>,
	string
>;

export type LEOFilterText = LEOFilterBase<
	'text',
	Omit<TextInputProps, 'value' | 'onChange'>,
	string
>;

export type LEOFilterTextarea = LEOFilterBase<
	'textarea',
	Omit<TextareaInputProps, 'value' | 'onChange'>,
	string
>;

export type LEOFilterSelect = LEOFilterBase<
	'select',
	Omit<DropdownInputProps, 'value' | 'onChange'>,
	string
>;

export type LEOFilterToggle = LEOFilterBase<
	'toggle',
	Omit<InputToggleProps, 'value' | 'onChange'>,
	boolean
>;

export type LEOFilter = NonNullable<
	| LEOFilterSearch
	| LEOFilterText
	| LEOFilterTextarea
	| LEOFilterSelect
	| LEOFilterToggle
>;
