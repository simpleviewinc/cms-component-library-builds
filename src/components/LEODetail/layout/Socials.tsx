import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import type { SocialTypes } from '../../SocialIcon/SocialIcon';
import { LEOSocialMap } from '../../SocialIcon/SocialIcon';
import SocialIconContainer from '../../SocialIconContainer';
import SocialIcon from '../../SocialIcon';
import styles from '../LEODetail.module.css';

export type SocialsProps = {
  /**
   * Array of social media links
   */
  socials: ListingDetailType['social'];
} & SVComponent &
  React.HtmlHTMLAttributes<HTMLDivElement>;

const Socials = forwardRef<HTMLDivElement, SocialsProps>(
  function Socials({ socials, className = '', ...otherProps }, ref) {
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
				{socials !== undefined && socials.map((item) => (
          <li key={item.smserviceid}>
            <SocialIcon
              className={styles['social-icon']}
              socialName={
                LEOSocialMap[
                  `serviceid_${item.smserviceid}` as keyof typeof LEOSocialMap
                ] as keyof typeof SocialTypes
              }
              sizeVariant='md'
              link={
                item.value
                  ? {
                      url: item.value,
                      target: '_blank',
                    }
                  : undefined
              }
            />
          </li>
				))}
			</SocialIconContainer>
		</ErrorBoundary>
	);
  },
);

export default Socials;
