import { render, screen } from '@testing-library/react';
import React from 'react';

import Difficulty, { DifficultyLevel } from './Difficulty';

describe('Difficulty', () => {
	it('sets the level correctly', () => {
		const levels = Object.keys(DifficultyLevel);
		render(
			<>
				{levels.map((level) => (
					<Difficulty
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
});
