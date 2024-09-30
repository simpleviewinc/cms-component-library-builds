import type { SearchInputProps } from '../SearchInput';
import { TextareaInputProps } from '../TextareaInput';
import { TextInputProps } from '../TextInput';

export type LEOFilterBase<T = unknown> = {
	title: string;
	value: T;
	onChange: (
		value: T,
	) => void | React.Dispatch<React.SetStateAction<T>>;
};

export type LEOFilterSearch<T = unknown> = LEOFilterBase<T> &
	SearchInputProps & {
		uiControl: 'search';
	};

export type LEOFilterText<T = unknown> = LEOFilterBase<T> &
	TextInputProps & {
		uiControl: 'text';
	};

export type LEOFilterTextarea<T = unknown> = LEOFilterBase<T> &
	TextareaInputProps & {
		uiControl: 'textarea';
	};

export type LEOFilter<T = unknown> = NonNullable<
	LEOFilterSearch<T> | LEOFilterText<T> | LEOFilterTextarea<T>
>;
