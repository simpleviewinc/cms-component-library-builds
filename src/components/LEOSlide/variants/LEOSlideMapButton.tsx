import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import Button from '../../Button';
import { SVComponent } from '../../../types/shared';
import styles from '../LEOSlide.module.css';
import ErrorBoundary from '../../ErrorBoundary';

export type LEOMapButtonProps = {
  onMapButtonClickHandler: React.Dispatch<
    React.SetStateAction<string>
  >;
  slideId: string;
  title?: string;
} & SVComponent;

const LEOSlideMapButton = forwardRef<
  HTMLButtonElement,
  LEOMapButtonProps
>(function LEOSlideMapButton(
	{
		onMapButtonClickHandler,
    className = '',
    title = 'View On Map',
    slideId,
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: ['map-button', ...className.trim().split(' ')],
		cssModules: [styles],
	});

  const handleButtonClick = (e:React.MouseEvent) => {
    e.preventDefault();
    onMapButtonClickHandler(slideId);
  };

	return (
    <ErrorBoundary name='View On Map Button'>
      <Button
        ref={ref}
        className={classes}
        size='small'
        variant='link'
        startIcon={{ name: 'location-dot' }}
        onClick={(e) => handleButtonClick(e)}
        {...args}
      >
        {title}
      </Button>
    </ErrorBoundary>
	);
});

export default LEOSlideMapButton;