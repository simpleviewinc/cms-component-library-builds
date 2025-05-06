/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import blogDetailTestData from '../../utils/test-data/blog/BlogPostTestData';
import BlogPost from './BlogPost';

expect.extend(toHaveNoViolations);

describe('Blog Post', () => {
  it('should render a blog post', async () => {
		render(<BlogPost data={blogDetailTestData[0]} />);

		const detailTitle = screen.getByText(
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
			blogDetailTestData[0].title!,
		);
		expect(detailTitle).toBeVisible();
  });

  it('should not have any testable a11y violations', async () => {
    const { container } = render(
      <BlogPost data={blogDetailTestData[0]} />,
    );
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});