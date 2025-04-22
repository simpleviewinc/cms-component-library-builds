/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMap } from '../../utils/test-data';
import YouMayAlsoLike from './YouMayAlsoLike';

expect.extend(toHaveNoViolations);
const title = 'Test Title';
const testYmalData = [
	{
		id: '668582b533ff9772dd2b93fe',
		title: 'Editorial Blog Widgets',
		image: {
			alt_text: 'Summit 2024',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2024',
		},
		url: '/blog/post/editorial-blog-widgets/',
		description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, deserunt ipsa totam quam quo nulla hic eos libero voluptatibus architecto vitae quibusdam porro iste nam saepe cum ratione! Alias, nesciunt!'
	},
	{
		id: '668582b533ff9772dd2b93fg',
		title: 'Editorial Blog Widgets 2',
		image: {
			alt_text: 'Summit 2025',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2025',
		},
		url: '/blog/post/editorial-blog-widgets-2/',
		description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero fugiat natus eius quibusdam tempora, molestias mollitia vero amet possimus quis aliquam consectetur eligendi hic esse sequi corrupti autem commodi dolores.'
	},
	{
		id: '668582b533ff9772dd2b93fh',
		title: 'Editorial Blog Widgets 3',
		image: {
			alt_text: 'Summit 2025',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2025',
		},
		url: '/blog/post/editorial-blog-widgets-3/',
		description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore in doloremque exercitationem fugiat labore, quisquam ad quasi. Nesciunt pariatur optio, commodi nobis earum voluptate molestias quidem nihil fugit consectetur! Obcaecati?'
	},
];

describe('You May Also Like', () => {

  it('should render with a title', () => {
    render(
      <YouMayAlsoLike
        data-testid='ymal-id'
        title={title}
        data={[{ data: testYmalData[0] }, { data: testYmalData[1] }, { data: testYmalData[2] }]}
        listingsCategoryMap={listingsCategoryMap}
      />,
    );
    const ymal = screen.getByTestId('ymal-id');
    const hasTitle = ymal.textContent?.includes(title);

    expect(ymal).toBeInTheDocument();
    expect(hasTitle).toBeTruthy();
  });

  it('should render all slides with no max set', () => {
    render(
      <YouMayAlsoLike
        data-testid='ymal-id'
        title={title}
        data={[{ data: testYmalData[0] }, { data: testYmalData[1] }, { data: testYmalData[2] }]}
        listingsCategoryMap={listingsCategoryMap}
      />,
    );
    const ymal = screen.getByTestId('ymal-id');

    testYmalData.forEach(item => {
      const slideTitle = ymal.textContent?.includes(item.title);
      expect(slideTitle).toBeTruthy();
    });
  });

  it('should render all slides with no max set', () => {
    const MAX = 1;
    render(
      <YouMayAlsoLike
        data-testid='ymal-id'
        title={title}
        data={[{ data: testYmalData[0] }, { data: testYmalData[1] }, { data: testYmalData[2] }]}
        listingsCategoryMap={listingsCategoryMap}
        maxResults={MAX}
      />,
    );
    const ymal = screen.getByTestId('ymal-id');

    testYmalData.forEach((item, index) => {
      const slideTitle = ymal.textContent?.includes(item.title);
      if (index < MAX) {
        expect(slideTitle).toBeTruthy();
      } else {
        expect(slideTitle).toBeFalsy();
      }
    });
  });

  it('should render', () => {
    render(
      <YouMayAlsoLike
        data-testid='ymal-id'
        title={title}
        data={[{ data: testYmalData[0] }, { data: testYmalData[1] }, { data: testYmalData[2] }]}
        listingsCategoryMap={listingsCategoryMap}
      />,
    );
    const ymal = screen.getByTestId('ymal-id');

    expect(ymal).toBeInTheDocument();
  });

  it('should not have any testable a11y violations', async () => {
    const { container } = render(
      <YouMayAlsoLike
        title={title}
        data={[
          { data: testYmalData[0] },
          { data: testYmalData[1] },
          { data: testYmalData[2] },
        ]}
        listingsCategoryMap={listingsCategoryMap}
      />,
    );
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});