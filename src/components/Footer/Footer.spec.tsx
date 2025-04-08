/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Footer, { type FooterProps } from './Footer';
import { socialMedia } from '../../utils/test-data';
import SVSvgWhite from './SVSvgWhite';
import MadeBySVWhiteSVG from './MadeBySVWhiteSVG';

expect.extend(toHaveNoViolations);

const props: FooterProps = {
	logo: {
		asset: <SVSvgWhite />,
	},
	address: {
		line1: '8950 N Oracle Road.,',
		line2: 'Oro Valley, Arizona 85704',
	},
	contactInfo: [{ title: '(520) 575-1151', link: 'tel:5205751151' }],
	links: [
		{
			link: {
				url: '/1',
			},
			title: 'Shortcut 1',
		},
		{
			link: {
				url: '/2',
			},
			title: 'Shortcut 2',
		},
		{
			link: {
				url: '/3',
			},
			title: 'Shortcut 3',
		},
		{
			link: {
				url: '/4',
			},
			title: 'Shortcut 4',
		},
		{
			link: {
				url: '/5',
			},
			title: 'Shortcut 5',
		},
	],
	socialMedia,
	madeBy: {
		ariaLabel: 'Made By Simpleview',
		logo: {
			asset: <MadeBySVWhiteSVG data-testid='madeby-testid' />,
			link: {
				url: 'http://simpleviewinc.com',
				target: '_blank',
			},
		},
	},
	copyrightText: '© 2024 Simpleview. All Rights Reserved',
};

describe('Footer', () => {
  it('should render the footer component', () => {
    render(
      <Footer data-testid='footer-testid' />,
    );
    const footer = screen.getByTestId('footer-testid');
    expect(footer).toBeInTheDocument();
  });

  it('should render a logo', () => {
    render(
      <Footer {...props} data-testid='footer-testid' />,
    );
    const logoSVG = screen.getByTestId('logo-testid');
    expect(logoSVG).toBeInTheDocument();
  });

  it('should render the address and phone number', () => {
    render(
      <Footer contactInfo={props.contactInfo} address={props.address} data-testid='footer-testid' />,
    );
    const fullAddress = props.address;
    if (fullAddress?.line1) {
      const address1 = screen.getByText(fullAddress?.line1);
      expect(address1).toBeInTheDocument();
    }
    if (fullAddress?.line2) {
      const address2 = screen.getByText(fullAddress?.line2);
      expect(address2).toBeInTheDocument();
    }
    if (fullAddress?.line3) {
      const address3 = screen.getByText(fullAddress?.line3);
      expect(address3).toBeInTheDocument();
    }
    if (props.contactInfo?.[0]) {
      const fullContactInfo = props.contactInfo?.[0];
      const phone = screen.getByText(fullContactInfo.title);
      expect(phone).toHaveAttribute('href', fullContactInfo.link);
      expect(phone).toBeInTheDocument();
    }
  });

  it('should render shortcut links', () => {
		render(
			<Footer
				{...props}
				data-testid='footer-testid'
			/>,
		);
    const shortcutLinks = props.links || [];
    shortcutLinks.forEach((link)=> {
      const linkText = link.title || '';
      const linkUrl = link.link;
      const linkEl = screen.getByText(linkText);
      expect(linkEl).toBeInTheDocument();
      expect(linkEl).toHaveAttribute('href', linkUrl.url);
    });
  });

  it('should render social media icons', () => {
		render(
			<Footer
				{...props}
				data-testid='footer-testid'
			/>,
		);
    const socials = props.socialMedia || [];
    const socialEls = document.querySelectorAll('.social-icon');
		expect(socialEls.length === socials.length).toBeTruthy();
  });

  it('should render copyright and made by information', () => {
		render(
			<Footer
				{...props}
				data-testid='footer-testid'
			/>,
		);
    if (props.copyrightText) {
      const copyrightText = screen.getByText(props.copyrightText);
      expect(copyrightText).toBeInTheDocument();
    }
		const madeByLogoSVG = screen.getByTestId('madeby-logo-testid');
		expect(madeByLogoSVG).toBeInTheDocument();
  });

  it('should not have any testable a11y violations', async () => {
    const { container } = render(
      <Footer {...props} />,
    );
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});