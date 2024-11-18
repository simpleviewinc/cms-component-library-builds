/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LEOFilters from './LEOFilters';
import Button from '../Button';
import { LEOFilterCustomControl } from './types';

describe('LEOFilters', () => {
	it('should accept a custom control', async () => {
		const user = userEvent.setup();

		type MyCustomFilterProps = {
			value: number;
			setValue: React.Dispatch<React.SetStateAction<number>>;
		};

		const MyCustomFilterComponent = ({
			value,
			setValue,
		}: MyCustomFilterProps) => (
			<div>
				<Button
					type='button'
					onClick={() => setValue(value + 1)}
				>
					Click to Add ({value})
				</Button>
				<p data-testid='custom-filter-value'>{value}</p>
			</div>
		);

		const Wrapper = () => {
			const [myValue, setMyValue] = React.useState(0);

			const myCustomFilter: LEOFilterCustomControl<MyCustomFilterProps> =
				{
					title: 'My Custom Filter',
					uiControl: 'custom',
					component: MyCustomFilterComponent,
					value: myValue,
					setValue: setMyValue,
				};

			return <LEOFilters filters={[myCustomFilter]} />;
		};

		render(<Wrapper />);

		expect(
			screen.getByTestId('custom-filter-value'),
		).toHaveTextContent('0');

		const button = screen.getByText(/Click to Add/i);

		await user.click(button);

		expect(button).toHaveTextContent('Click to Add (1)');
		expect(
			screen.getByTestId('custom-filter-value'),
		).toHaveTextContent('1');
	});
});
