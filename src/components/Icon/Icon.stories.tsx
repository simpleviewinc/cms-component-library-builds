import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import IconComponent, { IconSizes } from './Icon';
import Button from '../Button';

import styles from './Icon.stories.module.css';

export default {
	title: 'Universal Styles/Icon',
	component: IconComponent,
} as Meta<typeof IconComponent>;

export const Icon: StoryFn<typeof IconComponent> = (args) => (
	<IconComponent {...args} />
);
Icon.args = {
	name: 'playstation',
	appearance: 'brands',
	iconSize: 'custom',
	customSize: 3.75,
	widthType: 'fixed',
};

const sizeOptions: (keyof typeof IconSizes)[] = [
	'xs',
	'sm',
	'md',
	'lg',
	'xl',
	'2xl',
];
const widthTypeOptions: ('inherit' | 'fixed')[] = ['inherit', 'fixed'];
export const Sizes: StoryFn<typeof IconComponent> = () => (
	<>
		<table className={styles.sizes}>
			<thead>
				<tr>
					<th>Width Type</th>
					{sizeOptions.map((size) => (
						<th key={size}>{size.toUpperCase()}</th>
					))}
				</tr>
			</thead>
			<tbody>
				{widthTypeOptions.map((widthType) => (
					<tr key={widthType}>
						<td>
							{widthType.charAt(0).toUpperCase() +
								widthType.slice(1)}
						</td>
						{sizeOptions.map((size) => (
							<td key={size}>
								<IconComponent
									widthType={widthType}
									iconSize={size}
									name='caret-right'
									appearance='regular'
								/>
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
		<p>
			<span className={styles['legend-box']} />: Container Size
		</p>
		<p>
			<span className={styles['legend-icon']} />: Icon Size
		</p>
	</>
);

export const FixedAndInheritVariantUseCases: StoryFn<
	typeof IconComponent
> = () => (
	<div className={styles.uses}>
		<h6>Inherit (preferred) for buttons</h6>
		<div className={styles['button-group']}>
			<Button>
				<span>
					xsmall
					<IconComponent
						name='caret-right'
						widthType='inherit'
						iconSize='xs'
					/>
				</span>
			</Button>
			<Button>
				<span>
					small
					<IconComponent
						name='caret-right'
						widthType='inherit'
						iconSize='sm'
					/>
				</span>
			</Button>
			<Button>
				<span>
					medium
					<IconComponent
						name='caret-right'
						widthType='inherit'
						iconSize='md'
					/>
				</span>
			</Button>
		</div>
		<h6>Fixed</h6>
		<div className={styles['button-group']}>
			<Button>
				<span>
					xsmall
					<IconComponent
						name='caret-right'
						widthType='fixed'
						iconSize='xs'
					/>
				</span>
			</Button>
			<Button>
				<span>
					small
					<IconComponent
						name='caret-right'
						widthType='fixed'
						iconSize='sm'
					/>
				</span>
			</Button>
			<Button>
				<span>
					medium
					<IconComponent
						name='caret-right'
						widthType='fixed'
						iconSize='md'
					/>
				</span>
			</Button>
		</div>
		<h6>Inherit</h6>
		<ul className={styles.list}>
			<li>
				<IconComponent
					name='caret-right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
			<li>
				<IconComponent
					name='arrow-right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
			<li>
				<IconComponent
					name='chevron-right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
			<li>
				<IconComponent
					name='right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
		</ul>
		<h6>Fixed (preferred) for lists</h6>
		<ul className={styles.list}>
			<li>
				<IconComponent
					name='caret-right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
			<li>
				<IconComponent
					name='arrow-right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
			<li>
				<IconComponent
					name='chevron-right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
			<li>
				<IconComponent
					name='right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
		</ul>
	</div>
);
