import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DifficultySticker, {
	DifficultyLevel,
} from './DifficultySticker';

expect.extend(toHaveNoViolations);

describe('Difficulty', () => {
	it('sets the level correctly', () => {
		const levels = Object.keys(DifficultyLevel);
		render(
			<>
				{levels.map((level) => (
					<DifficultySticker
						level={level as keyof typeof DifficultyLevel}
						key={level}
						data-testid={level}
					/>
				))}
			</>,
		);

		levels.forEach((level) => {
			const difficulty = screen.getByTestId(level);
			expect(difficulty).toHaveClass(
				DifficultyLevel[level as keyof typeof DifficultyLevel],
			);
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<DifficultySticker
				level='easy'
				key='easy'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
