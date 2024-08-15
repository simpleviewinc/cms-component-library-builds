import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { NavItemControlProps } from './nav-item-types';
import { useToggle } from '../../hooks';
import { WrapLink } from '../Link';
import Icon from '../Icon';
import styles from './NavItem.module.css';

const NavItemControl = forwardRef<HTMLDivElement, NavItemControlProps>(
	function NavItemControl(
		{
			data,
			depth,
			href,
			openIcon,
			closeIcon,
			section = undefined,
			target = undefined,
			shownChildren = undefined,
			className = '',
			...otherProps
		},
		ref,
	) {
		const [dropdownOpen, toggleDropdownOpen] = useToggle();
		const classes = getClasses({
			classes: [
				'nav-item-control',
				`level-${depth}`,
				section || '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='NavItemControl'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<WrapLink
						className={styles['nav-link']}
						link={
							href
								? {
										url: href,
										target,
								  }
								: null
						}
					>
						{data.title}
					</WrapLink>

					{!!shownChildren?.length && (
						<button
							className={styles['dropdown-toggle']}
							aria-label={`${
								dropdownOpen ? 'close' : 'open'
							} submenu`}
							aria-haspopup='true'
							aria-expanded={dropdownOpen}
							aria-controls={`dropdown-${data.id}`}
							onClick={toggleDropdownOpen}
						>
							<Icon
								className={styles['open-icon']}
								{...openIcon}
								aria-hidden='true'
							/>
							<Icon
								className={styles['close-icon']}
								{...closeIcon}
								aria-hidden='true'
							/>
						</button>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default NavItemControl;
