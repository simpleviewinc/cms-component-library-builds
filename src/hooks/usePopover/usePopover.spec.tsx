import { render, screen } from '@testing-library/react';
import React, { ReactPortal } from "react";
// import ReactDOM from "react-dom";
import usePopover from "./usePopover";

describe('usePopover', () => {
	// beforeAll(() => {
  //   // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //   ReactDOM.createPortal = jest.fn((element, node): ReactPortal => {
  //     return element as ReactPortal;
  //   });
  // });

  // afterEach(() => {
  //   ReactDOM.createPortal.mockClear();
  // });

	it('should render a popover in the DOM', () => {
		const C = () => {
			const popver = usePopover({ current: document.createElement('button') });
			return <div>{popver(<div>hello world</div>)}</div>;
		};
		render(<C/>);

		expect(screen.getByText('hello world')).toBeInTheDocument();
	});
});
