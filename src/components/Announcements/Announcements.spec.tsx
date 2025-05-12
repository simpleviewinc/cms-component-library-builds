/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Announcements from './Announcements';
import { slide } from '../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('Announcements', () => {
  it('renders an announcement', async () => {
    render(
      <Announcements slide={slide}/>,
    );
    const titleEl = screen.getByRole('heading', { level: 3 });
    const imageEl = screen.getByRole('img', { name: slide.asset.altText }) as HTMLImageElement;
    const buttonEl = screen.getByRole('link', { name: slide.ctaLabel });

    expect(titleEl).toHaveTextContent(slide.title);
    expect(titleEl).toBeVisible();
    expect(imageEl).toBeVisible();
    expect(imageEl.src).toMatch(slide.asset?.thumbnail);
    expect(buttonEl).toBeVisible();
  });

  it('renders an announcement without a `read more` button', async () => {
    render(
      <Announcements slide={slide} hideLink/>,
    );

    const buttonEl = screen.queryByRole('link', { name: 'Read More' });

    expect(buttonEl).not.toBeInTheDocument();
  });

  it('renders an announcement without an image', async () => {
    render(
      <Announcements slide={slide} hideImage/>,
    );
    const imageEl = screen.queryByRole('img', { name: slide.asset.altText }) as HTMLImageElement;

    expect(imageEl).not.toBeInTheDocument();
  });

  it('closes the announcement', async () => {
    render(
      <Announcements
        slide={slide}
        data-testid='announcement-test'
      />,
    );
    const announcementEl = screen.getByTestId('announcement-test');
    expect(announcementEl).toBeInTheDocument();
    const button = screen.getByLabelText('Close announcement');

    await userEvent.click(button);
    expect(screen.queryByTestId('announcement-test')).not.toBeInTheDocument();
  });

  it('should not have any testable a11y violations', async () => {
    const { container } = render(
      <Announcements slide={slide}/>,
    );
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});