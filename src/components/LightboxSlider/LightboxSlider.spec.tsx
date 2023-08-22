/* eslint-disable testing-library/no-node-access */
import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
	accommodation,
	restaurant,
	attraction,
} from '../../utils/test-data';
import Lightbox from '../Lightbox';
import LightboxSlider from './LightboxSlider';
import { DataType } from '../../types/data-types';

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

describe('LightboxSlider', () => {
	const Demo = ({ items }: DataType) => {
		const [lightBoxOpen, setLightBoxOpen] = useState(false);
		return (
			<>
				<div
					style={{
						width: '50%',
						height: '50%',
						margin: '5%',
					}}
				>
					<h5>{`Click me, I'm a LightboxSlider`}</h5>
					<button
						style={{
							background: 'none',
							position: 'absolute',
							top: '0',
							bottom: '0',
							left: '0',
							right: '0',
							zIndex: '5',
						}}
						data-testid='lightbox-btn'
						onClick={() => setLightBoxOpen(true)}
					/>
				</div>
				<Lightbox
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
					data-testid='lightbox'
				>
					<LightboxSlider
						items={items.map((item: DataType) => ({
							_id: item._id,
							source: item.asset.thumbnail,
							type: item.type,
							caption:
								'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
						}))}
					/>
				</Lightbox>
			</>
		);
	};
	it('renders a slider', async () => {
		const user = userEvent.setup();
		render(
			// @ts-expect-error error doesn't make sense, these items have the required fields
			<Demo items={[accommodation, restaurant, attraction]} />,
		);
		const parent = screen.getByTestId('lightbox');
		await user.click(screen.getByTestId('lightbox-btn'));
		expect(
			parent.querySelector('.lightbox-slider'),
		).toBeInTheDocument();
	});
});