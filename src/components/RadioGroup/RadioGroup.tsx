import React, { forwardRef, useState, cloneElement, isValidElement } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './RadioGroup.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type RadioGroupProps = {
		/**
	 * Sets the name for the group.
	 */
		groupName: string;
		/**
		 * Sets the size of the radio buttons.
		 */
		variant?: 'sm' | 'lg';
		/**
		 * Sets the default radio button to be selected based off it's value.
		 */
		defaultValue?: string;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `RadioGroup` component is intended to accept `RadioButton` components.
 */
const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
	function Radio(
		{
			variant = 'sm',
			groupName,
			defaultValue = '',
			className = '',
      children,
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'radio-group',
				variant,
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
					`The RadioInput component requires a name prop and was not provided one. The following name has been provided: ${radioName}.`,
				);
			}
		}

		const [selectedButton, setSelectedButton] = useState(defaultValue);

		const handleButtonChange = (e:React.ChangeEvent<HTMLInputElement>) => {
      const selectedValue = e.currentTarget?.value || e.target.value;
			setSelectedButton(selectedValue);
		};

    const clonedChildren = React.Children.map(children, (child) => {
      if (isValidElement(child)) {
        if (child.type === React.Fragment && (React.Children.count(child) === 1)) {
          return React.Children.map(child.props.children, (c) => {
            return cloneElement(c as React.ReactElement, {
              variant,
              name: groupName,
              checked: c.props.value === selectedButton,
              onChange: handleButtonChange,
            });
          });
        }
          return cloneElement(child as React.ReactElement, {
            variant,
            name: groupName,
            checked: child.props.value === selectedButton,
            onChange: handleButtonChange,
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
	},
);

export default RadioGroup;
