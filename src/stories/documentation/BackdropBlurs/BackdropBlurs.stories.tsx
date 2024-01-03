/* eslint-disable @next/next/no-img-element */

import React from 'react';

import styles from './BackdropBlurs.module.css';

export default {
	title: 'Universal Styles/Backdrop Blurs',
};

const blurs = ['sm', 'md', 'lg', 'xl'];

const themes = ['light', 'dark'];

export const BackdropBlurs = () => {
	return (
		<div className={styles.root}>
			<img
				className={styles.image}
				src='https://images.unsplash.com/photo-1525498128493-380d1990a112?q=80&auto=format&fit=crop'
				alt='A green plant with a white background'
			/>
			<div className={styles.content}>
				{themes.map((theme) => (
					<div
						key={theme}
						className={styles.col}
					>
						{blurs.map((blur) => (
							<div
								key={blur}
								className={styles.cell}
								style={{
									background:
										theme === 'dark'
											? 'rgba(0, 0, 0, 0.5)'
											: 'rgba(255, 255, 255, 0.6)',
									color:
										theme === 'dark'
											? 'white'
											: 'black',
									backdropFilter: `var(--backdrop-blur-${blur})`,
									WebkitBackdropFilter: `var(--backdrop-blur-${blur})`,
								}}
							>
								<span>backdrop-blur-{blur}</span>
								<span>{theme}</span>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
};

BackdropBlurs.parameters = {
	controls: {
		hideNoControlsWarning: true,
	},
};
