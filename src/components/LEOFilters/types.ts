export type LEOFilter<T = unknown> = {
	/**
	 * The type of control used by the filter
	 */
	type:
		| 'search'
		| 'text'
		| 'textarea'
		| 'checkbox'
		| 'radio'
		| 'toggle'
		| 'select'
		| 'slider'
		| 'number'
		| 'daterange'
		| 'location';
	/**
	 * The label of the filter control
	 */
	label: string;
  /**
   * The programmatic name of the input field
   */
  name: string;
	/**
	 * Current value of the filter
	 */
	value: T;
	/**
	 * Callback when the filter value changes (accepts a callback function or React state setter)
	 */
	onChange: (
		value: T,
	) => void | React.Dispatch<React.SetStateAction<T>>;
};
