import React, {	forwardRef, useContext } from 'react';
import { SVComponentWithChildren,	HeadingType } from '../../../types/shared';
import { IconType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { useExpander } from '../../../hooks/useExpander';
import { Text } from '../../Text';
import Icon from '../../Icon';
import AccordionContext from '../AccordionContext';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './AccordionTab.module.css';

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
	 * Disable the interactivity of the tab.
	 */
	disabled?: boolean;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The AccordionTab component is a child of the Accordion component. Each AccordionTab is a distinct element with its own open state, heading, and content.
 */
const AccordionTab = forwardRef<HTMLDivElement, AccordionTabProps>(
  function AccordionTab(
    {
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
      className = '',
      disabled = false,
      style = {},
      ...otherProps
    },
    refEl,
  ) {
    const { defaultOpen } = useContext(AccordionContext);

    const isOpen = defaultOpen === 'all' || defaultOpen === id || defaultOpen?.includes(id);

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
        disabled ? 'disabled' : '',
        ...className.trim().split(' '),
      ],
      cssModules: [styles],
    });

		return (
			<ErrorBoundary name='Accordion Tab'>
				<div
					className={classes}
					id={id}
					ref={refEl}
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
							disabled={disabled}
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
										iconSize='lg'
										name={openIcon.name}
										appearance={openIcon.appearance}
									/>
									<Icon
										className={
											styles['closed-icon']
										}
										iconSize='lg'
										name={closedIcon.name}
										appearance={
											closedIcon.appearance
										}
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
							height: open ? `${height}px` : 0,
							...style,
						}}
						aria-labelledby={`${id}_tab`}
					>
						<div
							className={styles['accordion-content']}
							aria-hidden={!open}
							ref={ref}
						>
							{open && children}
						</div>
					</div>
				</div>
			</ErrorBoundary>
		);
  }
);

export default AccordionTab;