/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
// import userEvent from '@testing-library/user-event';
// import { SVComponentWithChildren } from '../../types/shared';
import LightboxButton from './LightboxButton';
// import Lightbox from '../Lightbox';

describe('LightboxButton', () => {
	it('should open the lightbox when clicked', () => {
    const setIsOpen = jest.fn();
    render(
      <LightboxButton isOpen={false} setIsOpen={setIsOpen}>
        Open Lightbox
      </LightboxButton>
    );
    const button = screen.getByText('Open Lightbox');
    fireEvent.click(button);

    expect(setIsOpen).toHaveBeenCalledWith(true);
  });

	it('should open the lightbox when Enter key is pressed', () => {
    const setIsOpen = jest.fn();
    render(
      <LightboxButton isOpen={false} setIsOpen={setIsOpen}>
        Open Lightbox
      </LightboxButton>
    );

    const button = screen.getByText('Open Lightbox');
    fireEvent.keyDown(button, { key: 'Enter' });

    expect(setIsOpen).toHaveBeenCalledWith(true);
  });

	it('should open the lightbox when Space key is pressed', () => {
    const setIsOpen = jest.fn();
    render(
      <LightboxButton isOpen={false} setIsOpen={setIsOpen}>
        Open Lightbox
      </LightboxButton>
    );

    const button = screen.getByText('Open Lightbox');
    fireEvent.keyDown(button, { key: 'Space' });

    expect(setIsOpen).toHaveBeenCalledWith(true);
  });
});
