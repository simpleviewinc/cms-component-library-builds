/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import blogDetailTestData from '../../utils/test-data/blog/BlogPostTestData';
import BlogPost from './BlogPost';
import WidgetImageType from '../../types/Widgets/ImageType';
import transformWidgetImageToMediaType from '../../stories/utils/transformWidgetImageToMediaType';

expect.extend(toHaveNoViolations);

const sharedBlogProps = {
	// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
	title: blogDetailTestData[0].title!,
	description: blogDetailTestData[0].description,
	categories: blogDetailTestData[0].categories?.map((cat) => ({
		title: cat.title as string,
		id: Number(cat._id),
	})),
	updated: blogDetailTestData[0].updated,
	tags: blogDetailTestData[0].tags?.map((tag) => ({
		title: tag.title as string,
		id: Number(tag._id),
	})),
	imageBoxProps: blogDetailTestData[0].image
		? {
				image: transformWidgetImageToMediaType(
					blogDetailTestData[0].image as WidgetImageType,
					[342, 198],
					[
						{
							minScreenWidth: '1000px',
							width: 1400,
							aspect: 1080 / 603,
						},
						{
							minScreenWidth: '600px',
							width: 1000,
							aspect: 754 / 419,
						},
					],
				),
		  }
		: undefined,
};

describe('Blog Post', () => {
	it('should render a blog post', async () => {
		render(<BlogPost {...sharedBlogProps} />);

		const detailTitle = screen.getByText(
			// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
			blogDetailTestData[0].title!,
		);
		expect(detailTitle).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<BlogPost {...sharedBlogProps} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
