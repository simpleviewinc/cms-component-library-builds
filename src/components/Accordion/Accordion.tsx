import React, { forwardRef, useContext, useMemo } from 'react';
import {
	SVComponent,
	SVComponentWithChildren,
	HeadingType,
} from '../../types/shared';
import { IconType } from '../../types/data-types';
import { getClasses } from '../../lib/componentLib';
import { useExpander } from '../../hooks/useExpander';
import { Text } from '../Text';
import Icon from '../Icon';
import styles from './Accordion.module.css';

type AccordionContextType = {
	defaultOpen: AccordionProps['defaultOpen'];
	initialHeightAll: number;
};

const AccordionContext = React.createContext<AccordionContextType>({
	defaultOpen: 'none',
	initialHeightAll: 0,
});

const AccordionContextProvider = ({
	children,
	defaultOpen = 'none',
	initialHeightAll = 0,
}: AccordionContextType & React.PropsWithChildren) => {
	const defaultContext = useMemo(() => {
		return {
			defaultOpen,
			initialHeightAll,
		};
	}, [defaultOpen, initialHeightAll]);

	return (
		<AccordionContext.Provider value={defaultContext}>
			{children}
		</AccordionContext.Provider>
	);
};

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
	closedIcon?: IconType;
	/**
	 * Defaults to the `'plus-circle'` FontAwesome icon at the `'regular'` weight. Defines the icon component used in the open tab state.
	 */
	openIcon?: IconType;
	/**
	 * Defaults to 0, sets initialHeight for single Accordion tab
	 */
	initialHeight?: number;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The AccordionTab component is a child of the Accordion component. Each AccordionTab is a distinct element with its own open state, heading, and content.
 */
export const AccordionTab = ({
	id,
	label,
	children,
	heading = 3,
	openIcon = {
		name: 'plus-circle',
		appearance: 'regular',
	},
	closedIcon = {
		name: 'minus-circle',
		appearance: 'regular',
	},
	initialHeight = 0,
	className = '',
	style = {},
	...otherProps
}: AccordionTabProps) => {
	const { defaultOpen, initialHeightAll } =
		useContext(AccordionContext);
	const isOpen = defaultOpen === 'all' || defaultOpen === id;
	const {
		ref,
		open,
		height,
		handleExpanderClick: toggleOpen,
	} = useExpander<HTMLDivElement>(isOpen);
	const classes = getClasses({
		classes: [
			'accordion-tab',
			open ? 'open' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<div
			className={classes}
			id={id}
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
						<span
							className={styles['expander-icon']}
							aria-hidden='true'
						>
							<Icon
								className={styles['open-icon']}
								name={openIcon.name}
								appearance={openIcon.appearance}
							/>
							<Icon
								className={styles['closed-icon']}
								name={closedIcon.name}
								appearance={closedIcon.appearance}
							/>
						</span>
					</Text>
				</button>
			</Text>

			<div
				className={styles['accordion-inner']}
				id={`${id}_content`}
				role='region'
				style={{
					height: open
						? `${height}px`
						: `${initialHeightAll || initialHeight}px`,
					...style,
				}}
				aria-labelledby={`${id}_tab`}
			>
				<div
					className={styles['accordion-content']}
					aria-hidden={!open}
					ref={ref}
				>
					{children}
				</div>
			</div>
		</div>
	);
};

export type AccordionProps = {
	/**
	 * Defines the child nodes. Should be AccordionTabs only.
	 */
	children:
		| React.ReactElement<AccordionTabProps>[]
		| React.ReactElement<AccordionTabProps>;
	/**
	 * Defaults to `'none'`. Sets the default state of the child accordion tabs. Pass in the id of an accordion tab to set a specific tab's default state to open.
	 */
	defaultOpen?: 'none' | 'all' | string;
	/**
	 * Defaults to 0, sets initialHeight for all Accordion tabs
	 */
	initialHeightAll?: number;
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
			initialHeightAll = 0,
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
			<AccordionContextProvider
				defaultOpen={defaultOpen}
				initialHeightAll={initialHeightAll}
			>
				<div
					className={classes}
					ref={ref}
					{...otherProps}
				>
					{children}
				</div>
			</AccordionContextProvider>
		);
	},
);
