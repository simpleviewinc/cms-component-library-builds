import React, { forwardRef, useEffect, useCallback } from 'react';
import {
	SVComponent,
	SVComponentWithChildren,
	HeadingType,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { useExpander } from '../../hooks/useExpander';
import { Text } from '../Text';
import Icon from '../Icon';
import styles from './Accordion.module.css';

export type AccordionTabProps = {
	/**
	 * A page-wide unique identifier. This is required for accessibility purposes.
	 */
	id: string;
	/**
	 * The text that appears in the accordion tab button.
	 */
	label: string;
	/**
	 * Defaults to `3`. Defines the heading level of the accordion tab title.
	 */
	heading?: HeadingType;
	/**
	 * Defaults to the `'minus-circle'` FontAwesome icon at the `'regular'` weight. Defines the icon component used in the closed tab state.
	 */
	closedIcon?: ReturnType<typeof Icon>;
	/**
	 * Defaults to the `'plus-circle'` FontAwesome icon at the `'regular'` weight. Defines the icon component used in the open tab state.
	 */
	openIcon?: ReturnType<typeof Icon>;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The AccordionTab component is a child of the Accordion component. Each AccordionTab is a distinct element with its own open state, heading, and content.
 */
export const AccordionTab = forwardRef<
	HTMLDivElement,
	AccordionTabProps
>(function AccordionTab(
	{
		id,
		label,
		children,
		heading = 3,
		closedIcon = (
			<Icon
				name='plus-circle'
				appearance='regular'
			/>
		),
		openIcon = (
			<Icon
				name='minus-circle'
				appearance='regular'
			/>
		),
		className = '',
		...otherProps
	},
	ref,
) {
	let instanceRef = ref
		? (ref as React.RefObject<HTMLDivElement>)
		: null;
	const expanderCallback = useCallback(
		(_open: boolean) => {
			if (_open) {
				instanceRef?.current?.setAttribute(
					'data-accordion-tab',
					'open',
				);
				return;
			}

			instanceRef?.current?.setAttribute(
				'data-accordion-tab',
				'closed',
			);
		},
		[instanceRef],
	);
	const {
		ref: newRef,
		open,
		handleExpanderClick: toggleOpen,
	} = useExpander<HTMLDivElement>(false, expanderCallback);
	const classes = getClasses({
		classes: [
			'accordion-tab',
			open ? 'open' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	instanceRef = (ref || newRef) as React.RefObject<HTMLDivElement>;

	useEffect(() => {
		const returnValue = () => toggleOpen(false);
		let parent: null | undefined | HTMLDivElement =
			instanceRef?.current?.closest('[data-accordion]');

		if (!parent) {
			expanderCallback(false);
			return returnValue;
		}

		parent = parent as HTMLDivElement;

		const { defaultOpen } = parent.dataset;

		if (defaultOpen === 'all' || defaultOpen === id) {
			toggleOpen(true);
			return returnValue;
		}

		expanderCallback(false);

		return returnValue;
	}, [id, instanceRef, expanderCallback, toggleOpen]);

	return (
		<div
			className={classes}
			id={id}
			ref={instanceRef}
			data-accordion-tab={undefined}
			{...otherProps}
		>
			<Text
				as={`h${heading}`}
				variant={`heading${heading}`}
				className={styles['accordion-heading']}
			>
				<button
					className={styles['accordion-trigger']}
					aria-expanded={open}
					aria-controls={`${id}_content`}
					id={`${id}_tab`}
					type='button'
					onClick={() => toggleOpen()}
				>
					<Text
						as='span'
						className={styles['accordion-title']}
					>
						{label}
						{open ? openIcon : closedIcon}
					</Text>
				</button>
			</Text>

			<div
				className={styles['accordion-content']}
				id={`${id}_content`}
				role='region'
				aria-labelledby={`${id}_tab`}
			>
				{children}
			</div>
		</div>
	);
});

export type AccordionProps = {
	/**
	 * Defines the child nodes. Should be AccordionTabs only.
	 */
	children: ReturnType<typeof AccordionTab>;
	/**
	 * Defaults to `'none'`. Sets the default state of the child accordion tabs. Pass in the id of an accordion tab to set a specific tab's default state to open.
	 */
	defaultOpen?: 'none' | 'all' | string;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The Accordion component is a wrapper for AccordionTab components. The only permitted children are AccordionTabs.
 */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
	function Accordion(
		{
			children,
			defaultOpen = 'none',
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['accordion', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<div
				className={classes}
				ref={ref}
				data-default-open={defaultOpen}
				data-accordion
				{...otherProps}
			>
				{children}
			</div>
		);
	},
);
