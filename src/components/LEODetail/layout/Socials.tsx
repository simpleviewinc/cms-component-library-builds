import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithRef } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import type { SocialIconProps } from '../../SocialIcon/SocialIcon';
import SocialIconContainer from '../../SocialIconContainer';
import SocialIcon from '../../SocialIcon';
import styles from '../LEODetail.module.css';

export type SocialsProps = {
	/**
	 * Array of social media links
	 */
	socials: { name: SocialIconProps['socialName']; url: string }[];
} & SVComponentWithRef;

const Socials = ({
	socials,
	className = '',
	ref,
	...otherProps
}: SocialsProps) => {
	const classes = getClasses({
		classes: ['socials', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Socials'>
			<SocialIconContainer
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{socials !== undefined &&
					socials.map(({ name, url }) => (
						<li key={name}>
							<SocialIcon
								className={styles['social-icon']}
								socialName={name}
								sizeVariant='md'
								link={{
									url,
									target: '_blank',
								}}
							/>
						</li>
					))}
			</SocialIconContainer>
		</ErrorBoundary>
	);
};

export default Socials;
