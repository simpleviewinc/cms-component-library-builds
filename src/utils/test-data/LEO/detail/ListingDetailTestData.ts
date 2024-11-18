import { ListingDetailType } from '../../../../types/LEO/detail/ListingDetailType';
import { ListingCategoryMap } from '../../../../types/LEO/LEOSharedTypes';
import eventData from '../EventTestData';
import offerData from '../OfferTestData';

export const listingsDetailCategoryMap: ListingCategoryMap = {
	lodging: [26],
	attraction: [262],
	tour: [592],
	restaurant: [22],
};

export const lodgingDetailTestData: ListingDetailType = {
	recid: 43543,
	title: 'Miraval All Inclusive Wellness Resort & Spa',
	region: 'Catalina',
	primaryCategory: {
		subcatid: 1870,
		subcatname: 'Resort & Spa',
		catname: 'Hotels',
		catid: 26,
	},
	weburl: 'http://www.simpleviewinc.com',
	address: '5000 East, E Vía Estancia Miraval, Tucson, AZ 85739',
	phone: `(855) 234-1672\nToll Free: (800) 232-3969`,
	email: 'test@simpleviewinc.com',
	tripAdvisor: {
		rating: 4,
		rankText: 'Ranked #4 of 142 hotels in Tucson',
		reviewCount: 2970,
		reviewLink: 'https://www.simpleviewinc.com',
	},
	social: [
		{
			fieldname: 'URL',
			value: 'https://twitter.com/simpleview',
			smfieldid: 1,
			smserviceid: 1,
		},
		{
			fieldname: 'URL',
			value: 'https://www.facebook.com/simpleview',
			smfieldid: 1,
			smserviceid: 4,
		},
		{
			fieldname: 'URL',
			value: 'https://www.instagram.com/Simpleview_Inc',
			smfieldid: 7,
			smserviceid: 13,
		},
	],
	description: `
    <img src="https://picsum.photos/seed/sv-leo-detail-lodging-test-data/300/100" alt="" aria-hidden="true">
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
  `,
	latitude: 32.289116,
	longitude: -110.87396872014719,
	media: [
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
	],
	amenityTree: [
		{
			tabshortname: 'accommodationamenities',
			amenitytabname: 'Accommodations',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Accommodations',
				},
			],
			amenitytabid: 1040,
			sortorder: 1,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'General',
						},
					],
					amenitytabid: 1040,
					sortorder: 42,
					amenitygroupname: 'General',
					amenitygroupid: 178,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Breakfast Options',
								},
							],
							description:
								'What breakfast options are available',
							sortorder: 1,
							label: 'Breakfast Options',
							amenitygroupid: 178,
							values: [
								{
									listid: 181,
									sortorder: 1,
									listvalue: 'Continental',
								},
								{
									listid: 182,
									sortorder: 2,
									listvalue: 'Breakfast Menu',
								},
								{
									listid: 183,
									sortorder: 3,
									listvalue: 'Breakfast Buffet',
								},
								{
									listid: 184,
									sortorder: 4,
									listvalue: 'No Breakfast',
								},
								{
									listid: 185,
									sortorder: 5,
									listvalue: 'Poptarts',
								},
							],
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Dropdown',
							numeric: false,
							shortname: 'bkfst',
							array: true,
							fieldid: 686,
							typeid: 7,
							uniquename: 'accommodationamenities_bkfst',
							doc: {
								listid: 181,
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'Continental',
								label: 'Breakfast Options',
								shortname: 'bkfst',
								amenitygroupid: 178,
								digits: 0,
								fieldid: 686,
								typeid: 7,
								type: 'Dropdown',
								value_raw: {
									listid: 181,
									value: 'Continental',
								},
								value_string: 'Continental',
								uniquename:
									'accommodationamenities_bkfst',
							},
							localeLabel: 'Breakfast Options',
						},
					],
					hasDoc: [true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Guest Room Details',
						},
					],
					amenitytabid: 1040,
					sortorder: 57,
					amenitygroupname: 'Guest Room Details',
					amenitygroupid: 94,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: '1 Date field',
								},
							],
							description: 'date',
							sortorder: 1,
							label: '1 Date field',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Date',
							numeric: false,
							shortname: 'onedatefld',
							array: false,
							fieldid: 527,
							typeid: 2,
							uniquename:
								'accommodationamenities_onedatefld',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: '2020-07-15',
								label: '1 Date field',
								shortname: 'onedatefld',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 527,
								typeid: 2,
								type: 'Date',
								value_raw: '2020-07-15T00:00:00.000Z',
								value_string: '07/15/2020',
								uniquename:
									'accommodationamenities_onedatefld',
							},
							localeLabel: '1 Date field',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Airport Shuttle',
								},
							],
							sortorder: 3,
							label: 'Airport Shuttle',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'shuttle',
							array: false,
							fieldid: 516,
							typeid: 11,
							uniquename:
								'accommodationamenities_shuttle',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Airport Shuttle',
								shortname: 'shuttle',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 516,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_shuttle',
							},
							localeLabel: 'Airport Shuttle',
						},
						{
							sortorder: 6,
							label: 'Concierge Services',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'concierge',
							array: false,
							fieldid: 517,
							typeid: 11,
							uniquename:
								'accommodationamenities_concierge',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Concierge Services',
								shortname: 'concierge',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 517,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_concierge',
							},
							localeLabel: 'Concierge Services',
						},
						{
							sortorder: 12,
							label: 'On-Demand Movies',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'paymovies',
							array: false,
							fieldid: 260,
							typeid: 11,
							uniquename:
								'accommodationamenities_paymovies',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'On-Demand Movies',
								shortname: 'paymovies',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 260,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_paymovies',
							},
							localeLabel: 'On-Demand Movies',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Pottery',
								},
							],
							sortorder: 14,
							label: 'Pottery',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'pottery',
							array: false,
							fieldid: 663,
							typeid: 11,
							uniquename:
								'accommodationamenities_pottery',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Pottery',
								shortname: 'pottery',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 663,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_pottery',
							},
							localeLabel: 'Pottery',
						},
						{
							description:
								'Spa Bathrooms are an option in guestrooms',
							sortorder: 19,
							label: 'Spa Bathrooms',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'spabath',
							array: false,
							fieldid: 506,
							typeid: 11,
							uniquename:
								'accommodationamenities_spabath',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Spa Bathrooms',
								shortname: 'spabath',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 506,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_spabath',
							},
							localeLabel: 'Spa Bathrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Turn Down Service',
								},
							],
							description:
								"Imagine returning to your beautifully appointed room, where the bed is expertly prepared with plush linens and sumptuous pillows, ready to envelop you in a cocoon of softness. We'll also provide a selection of thoughtful amenities, such as refreshing bottled water, sweet treats, or aromatic scents, to enhance your relaxation.",
							sortorder: 25,
							label: 'Turn Down Service',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'turn',
							array: false,
							fieldid: 722,
							typeid: 11,
							uniquename: 'accommodationamenities_turn',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Turn Down Service',
								shortname: 'turn',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 722,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_turn',
							},
							localeLabel: 'Turn Down Service',
						},
					],
					hasDoc: [true, true, true, true, true, true, true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Test SubCat',
						},
					],
					amenitytabid: 1040,
					sortorder: 108,
					amenitygroupname: 'Test SubCat',
					amenitygroupid: 163,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'miami2',
								},
							],
							sortorder: 1,
							label: 'miami2',
							amenitygroupid: 163,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'miami',
							array: false,
							fieldid: 690,
							typeid: 11,
							uniquename: 'accommodationamenities_miami',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'miami2',
								shortname: 'miami',
								amenitygroupid: 163,
								digits: 0,
								fieldid: 690,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_miami',
							},
							localeLabel: 'miami2',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'adacompliance',
			amenitytabname: 'ADA Compliance',
			amenitytabid: 1057,
			sortorder: 4,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Accessibility',
						},
					],
					amenitytabid: 1057,
					sortorder: 2,
					amenitygroupname: 'Accessibility',
					amenitygroupid: 143,
					fields: [
						{
							sortorder: 2,
							label: 'Elevator',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'ele',
							array: false,
							fieldid: 480,
							typeid: 11,
							uniquename: 'adacompliance_ele',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Elevator',
								shortname: 'ele',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 480,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_ele',
							},
							localeLabel: 'Elevator',
						},
						{
							sortorder: 3,
							label: 'Number of Handicap Parking Spaces',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'num',
							array: false,
							fieldid: 479,
							typeid: 4,
							uniquename: 'adacompliance_num',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '10',
								label: 'Number of Handicap Parking Spaces',
								shortname: 'num',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 479,
								typeid: 4,
								type: 'Number',
								value_raw: 10,
								value_string: '10',
								uniquename: 'adacompliance_num',
							},
							localeLabel:
								'Number of Handicap Parking Spaces',
						},
						{
							sortorder: 4,
							label: 'Number of Wheelchair Accessible Restrooms',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'whl',
							array: false,
							fieldid: 481,
							typeid: 4,
							uniquename: 'adacompliance_whl',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '20',
								label: 'Number of Wheelchair Accessible Restrooms',
								shortname: 'whl',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 481,
								typeid: 4,
								type: 'Number',
								value_raw: 20,
								value_string: '20',
								uniquename: 'adacompliance_whl',
							},
							localeLabel:
								'Number of Wheelchair Accessible Restrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Service Animals permitted',
								},
							],
							sortorder: 6,
							label: 'Service Animals permitted',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'servicedog',
							array: false,
							fieldid: 644,
							typeid: 11,
							uniquename: 'adacompliance_servicedog',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Service Animals permitted',
								shortname: 'servicedog',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 644,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_servicedog',
							},
							localeLabel: 'Service Animals permitted',
						},
						{
							description:
								'Does this property have access for guest in wheelchairs? ',
							sortorder: 7,
							label: 'Wheelchair Accessible',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'wc',
							array: false,
							fieldid: 473,
							typeid: 11,
							uniquename: 'adacompliance_wc',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Wheelchair Accessible',
								shortname: 'wc',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 473,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_wc',
							},
							localeLabel: 'Wheelchair Accessible',
						},
					],
					hasDoc: [true, true, true, true, true],
				},
				{
					amenitytabid: 1057,
					sortorder: 84,
					amenitygroupname: 'Public Accommodations',
					amenitygroupid: 144,
					fields: [
						{
							description:
								'Does the property provide access to blind and visually impaired guests?',
							sortorder: 1,
							label: 'Blind and Visually Impaired Services',
							amenitygroupid: 144,
							values: [
								{
									listid: 143,
									sortorder: 1,
									listvalue:
										'Large Print Format Material',
								},
								{
									listid: 144,
									sortorder: 2,
									listvalue: 'Verbal Instructions',
								},
								{
									listid: 145,
									sortorder: 3,
									listvalue: 'Brail Materials',
								},
							],
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Multi-Select',
							numeric: false,
							shortname: 'bvi',
							array: true,
							fieldid: 474,
							typeid: 12,
							uniquename: 'adacompliance_bvi',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								valuearray: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								label: 'Blind and Visually Impaired Services',
								shortname: 'bvi',
								amenitygroupid: 144,
								digits: 0,
								fieldid: 474,
								typeid: 12,
								type: 'Multi-Select',
								value_raw: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								value_string:
									'Large Print Format Material, Verbal Instructions, Brail Materials',
								uniquename: 'adacompliance_bvi',
							},
							localeLabel:
								'Blind and Visually Impaired Services',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'diningandentertainment',
			amenitytabname: 'Dining & Entertainment',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Dining & Entertainment',
				},
			],
			amenitytabid: 4,
			sortorder: 17,
			groups: [
				{
					amenitytabid: 4,
					sortorder: 48,
					amenitygroupname: 'General Information',
					amenitygroupid: 128,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Family Friendly?',
								},
							],
							sortorder: 1,
							label: 'Family Friendly?',
							amenitygroupid: 128,
							tabshortname: 'diningandentertainment',
							amenitytabid: 4,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'familyfriendly',
							array: false,
							fieldid: 388,
							typeid: 11,
							uniquename:
								'diningandentertainment_familyfriendly',
							doc: {
								tabshortname: 'diningandentertainment',
								amenitytabid: 4,
								value: 'true',
								label: 'Family Friendly?',
								shortname: 'familyfriendly',
								amenitygroupid: 128,
								digits: 0,
								fieldid: 388,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'diningandentertainment_familyfriendly',
							},
							localeLabel: 'Family Friendly?',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'hoursofoperation',
			amenitytabname: 'Hours of Operation',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Hours of Operation',
				},
			],
			amenitytabid: 1082,
			sortorder: 30,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Opening_Hours',
						},
					],
					amenitytabid: 1082,
					sortorder: 77,
					amenitygroupname: 'Opening_Hours',
					amenitygroupid: 180,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Current Hours',
								},
							],
							sortorder: 1,
							label: 'Current Hours',
							amenitygroupid: 180,
							tabshortname: 'hoursofoperation',
							amenitytabid: 1082,
							fieldtype: 'Text',
							numeric: false,
							shortname: 'currenthours',
							array: false,
							fieldid: 651,
							typeid: 8,
							uniquename: 'hoursofoperation_currenthours',
							doc: {
								tabshortname: 'hoursofoperation',
								amenitytabid: 1082,
								value: 'Call ahead or check website',
								label: 'Current Hours',
								shortname: 'currenthours',
								amenitygroupid: 180,
								digits: 0,
								fieldid: 651,
								typeid: 8,
								type: 'Text',
								value_raw:
									'Call ahead or check website',
								value_string:
									'Call ahead or check website',
								uniquename:
									'hoursofoperation_currenthours',
							},
							localeLabel: 'Current Hours',
						},
					],
					hasDoc: [true],
				},
			],
		},
	],
	meetingFacilities: [
		{
			tabshortname: 'accommodationamenities',
			amenitytabname: 'Accommodations',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Accommodations',
				},
			],
			amenitytabid: 1040,
			sortorder: 1,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'General',
						},
					],
					amenitytabid: 1040,
					sortorder: 42,
					amenitygroupname: 'General',
					amenitygroupid: 178,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Breakfast Options',
								},
							],
							description:
								'What breakfast options are available',
							sortorder: 1,
							label: 'Breakfast Options',
							amenitygroupid: 178,
							values: [
								{
									listid: 181,
									sortorder: 1,
									listvalue: 'Continental',
								},
								{
									listid: 182,
									sortorder: 2,
									listvalue: 'Breakfast Menu',
								},
								{
									listid: 183,
									sortorder: 3,
									listvalue: 'Breakfast Buffet',
								},
								{
									listid: 184,
									sortorder: 4,
									listvalue: 'No Breakfast',
								},
								{
									listid: 185,
									sortorder: 5,
									listvalue: 'Poptarts',
								},
							],
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Dropdown',
							numeric: false,
							shortname: 'bkfst',
							array: true,
							fieldid: 686,
							typeid: 7,
							uniquename: 'accommodationamenities_bkfst',
							doc: {
								listid: 181,
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'Continental',
								label: 'Breakfast Options',
								shortname: 'bkfst',
								amenitygroupid: 178,
								digits: 0,
								fieldid: 686,
								typeid: 7,
								type: 'Dropdown',
								value_raw: {
									listid: 181,
									value: 'Continental',
								},
								value_string: 'Continental',
								uniquename:
									'accommodationamenities_bkfst',
							},
							localeLabel: 'Breakfast Options',
						},
					],
					hasDoc: [true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Guest Room Details',
						},
					],
					amenitytabid: 1040,
					sortorder: 57,
					amenitygroupname: 'Guest Room Details',
					amenitygroupid: 94,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: '1 Date field',
								},
							],
							description: 'date',
							sortorder: 1,
							label: '1 Date field',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Date',
							numeric: false,
							shortname: 'onedatefld',
							array: false,
							fieldid: 527,
							typeid: 2,
							uniquename:
								'accommodationamenities_onedatefld',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: '2020-07-15',
								label: '1 Date field',
								shortname: 'onedatefld',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 527,
								typeid: 2,
								type: 'Date',
								value_raw: '2020-07-15T00:00:00.000Z',
								value_string: '07/15/2020',
								uniquename:
									'accommodationamenities_onedatefld',
							},
							localeLabel: '1 Date field',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Airport Shuttle',
								},
							],
							sortorder: 3,
							label: 'Airport Shuttle',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'shuttle',
							array: false,
							fieldid: 516,
							typeid: 11,
							uniquename:
								'accommodationamenities_shuttle',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Airport Shuttle',
								shortname: 'shuttle',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 516,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_shuttle',
							},
							localeLabel: 'Airport Shuttle',
						},
						{
							sortorder: 6,
							label: 'Concierge Services',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'concierge',
							array: false,
							fieldid: 517,
							typeid: 11,
							uniquename:
								'accommodationamenities_concierge',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Concierge Services',
								shortname: 'concierge',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 517,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_concierge',
							},
							localeLabel: 'Concierge Services',
						},
						{
							sortorder: 12,
							label: 'On-Demand Movies',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'paymovies',
							array: false,
							fieldid: 260,
							typeid: 11,
							uniquename:
								'accommodationamenities_paymovies',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'On-Demand Movies',
								shortname: 'paymovies',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 260,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_paymovies',
							},
							localeLabel: 'On-Demand Movies',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Pottery',
								},
							],
							sortorder: 14,
							label: 'Pottery',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'pottery',
							array: false,
							fieldid: 663,
							typeid: 11,
							uniquename:
								'accommodationamenities_pottery',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Pottery',
								shortname: 'pottery',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 663,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_pottery',
							},
							localeLabel: 'Pottery',
						},
						{
							description:
								'Spa Bathrooms are an option in guestrooms',
							sortorder: 19,
							label: 'Spa Bathrooms',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'spabath',
							array: false,
							fieldid: 506,
							typeid: 11,
							uniquename:
								'accommodationamenities_spabath',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Spa Bathrooms',
								shortname: 'spabath',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 506,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_spabath',
							},
							localeLabel: 'Spa Bathrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Turn Down Service',
								},
							],
							description:
								"Imagine returning to your beautifully appointed room, where the bed is expertly prepared with plush linens and sumptuous pillows, ready to envelop you in a cocoon of softness. We'll also provide a selection of thoughtful amenities, such as refreshing bottled water, sweet treats, or aromatic scents, to enhance your relaxation.",
							sortorder: 25,
							label: 'Turn Down Service',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'turn',
							array: false,
							fieldid: 722,
							typeid: 11,
							uniquename: 'accommodationamenities_turn',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Turn Down Service',
								shortname: 'turn',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 722,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_turn',
							},
							localeLabel: 'Turn Down Service',
						},
					],
					hasDoc: [true, true, true, true, true, true, true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Test SubCat',
						},
					],
					amenitytabid: 1040,
					sortorder: 108,
					amenitygroupname: 'Test SubCat',
					amenitygroupid: 163,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'miami2',
								},
							],
							sortorder: 1,
							label: 'miami2',
							amenitygroupid: 163,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'miami',
							array: false,
							fieldid: 690,
							typeid: 11,
							uniquename: 'accommodationamenities_miami',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'miami2',
								shortname: 'miami',
								amenitygroupid: 163,
								digits: 0,
								fieldid: 690,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_miami',
							},
							localeLabel: 'miami2',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'adacompliance',
			amenitytabname: 'ADA Compliance',
			amenitytabid: 1057,
			sortorder: 4,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Accessibility',
						},
					],
					amenitytabid: 1057,
					sortorder: 2,
					amenitygroupname: 'Accessibility',
					amenitygroupid: 143,
					fields: [
						{
							sortorder: 2,
							label: 'Elevator',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'ele',
							array: false,
							fieldid: 480,
							typeid: 11,
							uniquename: 'adacompliance_ele',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Elevator',
								shortname: 'ele',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 480,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_ele',
							},
							localeLabel: 'Elevator',
						},
						{
							sortorder: 3,
							label: 'Number of Handicap Parking Spaces',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'num',
							array: false,
							fieldid: 479,
							typeid: 4,
							uniquename: 'adacompliance_num',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '10',
								label: 'Number of Handicap Parking Spaces',
								shortname: 'num',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 479,
								typeid: 4,
								type: 'Number',
								value_raw: 10,
								value_string: '10',
								uniquename: 'adacompliance_num',
							},
							localeLabel:
								'Number of Handicap Parking Spaces',
						},
						{
							sortorder: 4,
							label: 'Number of Wheelchair Accessible Restrooms',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'whl',
							array: false,
							fieldid: 481,
							typeid: 4,
							uniquename: 'adacompliance_whl',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '20',
								label: 'Number of Wheelchair Accessible Restrooms',
								shortname: 'whl',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 481,
								typeid: 4,
								type: 'Number',
								value_raw: 20,
								value_string: '20',
								uniquename: 'adacompliance_whl',
							},
							localeLabel:
								'Number of Wheelchair Accessible Restrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Service Animals permitted',
								},
							],
							sortorder: 6,
							label: 'Service Animals permitted',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'servicedog',
							array: false,
							fieldid: 644,
							typeid: 11,
							uniquename: 'adacompliance_servicedog',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Service Animals permitted',
								shortname: 'servicedog',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 644,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_servicedog',
							},
							localeLabel: 'Service Animals permitted',
						},
						{
							description:
								'Does this property have access for guest in wheelchairs? ',
							sortorder: 7,
							label: 'Wheelchair Accessible',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'wc',
							array: false,
							fieldid: 473,
							typeid: 11,
							uniquename: 'adacompliance_wc',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Wheelchair Accessible',
								shortname: 'wc',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 473,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_wc',
							},
							localeLabel: 'Wheelchair Accessible',
						},
					],
					hasDoc: [true, true, true, true, true],
				},
				{
					amenitytabid: 1057,
					sortorder: 84,
					amenitygroupname: 'Public Accommodations',
					amenitygroupid: 144,
					fields: [
						{
							description:
								'Does the property provide access to blind and visually impaired guests?',
							sortorder: 1,
							label: 'Blind and Visually Impaired Services',
							amenitygroupid: 144,
							values: [
								{
									listid: 143,
									sortorder: 1,
									listvalue:
										'Large Print Format Material',
								},
								{
									listid: 144,
									sortorder: 2,
									listvalue: 'Verbal Instructions',
								},
								{
									listid: 145,
									sortorder: 3,
									listvalue: 'Brail Materials',
								},
							],
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Multi-Select',
							numeric: false,
							shortname: 'bvi',
							array: true,
							fieldid: 474,
							typeid: 12,
							uniquename: 'adacompliance_bvi',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								valuearray: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								label: 'Blind and Visually Impaired Services',
								shortname: 'bvi',
								amenitygroupid: 144,
								digits: 0,
								fieldid: 474,
								typeid: 12,
								type: 'Multi-Select',
								value_raw: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								value_string:
									'Large Print Format Material, Verbal Instructions, Brail Materials',
								uniquename: 'adacompliance_bvi',
							},
							localeLabel:
								'Blind and Visually Impaired Services',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'diningandentertainment',
			amenitytabname: 'Dining & Entertainment',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Dining & Entertainment',
				},
			],
			amenitytabid: 4,
			sortorder: 17,
			groups: [
				{
					amenitytabid: 4,
					sortorder: 48,
					amenitygroupname: 'General Information',
					amenitygroupid: 128,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Family Friendly?',
								},
							],
							sortorder: 1,
							label: 'Family Friendly?',
							amenitygroupid: 128,
							tabshortname: 'diningandentertainment',
							amenitytabid: 4,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'familyfriendly',
							array: false,
							fieldid: 388,
							typeid: 11,
							uniquename:
								'diningandentertainment_familyfriendly',
							doc: {
								tabshortname: 'diningandentertainment',
								amenitytabid: 4,
								value: 'true',
								label: 'Family Friendly?',
								shortname: 'familyfriendly',
								amenitygroupid: 128,
								digits: 0,
								fieldid: 388,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'diningandentertainment_familyfriendly',
							},
							localeLabel: 'Family Friendly?',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'hoursofoperation',
			amenitytabname: 'Hours of Operation',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Hours of Operation',
				},
			],
			amenitytabid: 1082,
			sortorder: 30,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Opening_Hours',
						},
					],
					amenitytabid: 1082,
					sortorder: 77,
					amenitygroupname: 'Opening_Hours',
					amenitygroupid: 180,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Current Hours',
								},
							],
							sortorder: 1,
							label: 'Current Hours',
							amenitygroupid: 180,
							tabshortname: 'hoursofoperation',
							amenitytabid: 1082,
							fieldtype: 'Text',
							numeric: false,
							shortname: 'currenthours',
							array: false,
							fieldid: 651,
							typeid: 8,
							uniquename: 'hoursofoperation_currenthours',
							doc: {
								tabshortname: 'hoursofoperation',
								amenitytabid: 1082,
								value: 'Call ahead or check website',
								label: 'Current Hours',
								shortname: 'currenthours',
								amenitygroupid: 180,
								digits: 0,
								fieldid: 651,
								typeid: 8,
								type: 'Text',
								value_raw:
									'Call ahead or check website',
								value_string:
									'Call ahead or check website',
								uniquename:
									'hoursofoperation_currenthours',
							},
							localeLabel: 'Current Hours',
						},
					],
					hasDoc: [true],
				},
			],
		},
	],
	similar: [
		{
			title: 'Offers',
			data: offerData,
		},
		{
			title: 'Events',
			data: eventData,
		},
	],
};

export const attractionDetailTestData: ListingDetailType = {
	recid: 44655,
	title: 'Topgolf Range & Restaurant',
	region: 'Marana',
	primaryCategory: {
		subcatid: 2089,
		subcatname: 'Golf',
		catname: 'Things to Do',
		catid: 262,
	},
	weburl: 'http://www.simpleviewinc.com',
	address: '4050 W Costco Pl Tucson, AZ',
	phone: '(520) 284-5047',
	email: 'test@simpleviewinc.com',
	hoursOfOperation: [
		{
			days: 'Mon',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Tue',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Wed',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Thu',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Fri',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Sat',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Sun',
			hours: 'Closed',
		},
	],
	tripAdvisor: {
		rating: 4,
		rankText: 'Ranked #4 of 142 hotels in Tucson',
		reviewCount: 2970,
		reviewLink: 'https://www.simpleviewinc.com',
	},
	social: [
		{
			fieldname: 'URL',
			value: 'https://twitter.com/simpleview',
			smfieldid: 1,
			smserviceid: 1,
		},
		{
			fieldname: 'URL',
			value: 'https://www.facebook.com/simpleview',
			smfieldid: 1,
			smserviceid: 4,
		},
		{
			fieldname: 'URL',
			value: 'https://www.instagram.com/Simpleview_Inc',
			smfieldid: 7,
			smserviceid: 13,
		},
	],
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
	latitude: 32.289116,
	longitude: -110.873968,
	amenityTree: [
		{
			tabshortname: 'accommodationamenities',
			amenitytabname: 'Accommodations',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Accommodations',
				},
			],
			amenitytabid: 1040,
			sortorder: 1,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'General',
						},
					],
					amenitytabid: 1040,
					sortorder: 42,
					amenitygroupname: 'General',
					amenitygroupid: 178,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Breakfast Options',
								},
							],
							description:
								'What breakfast options are available',
							sortorder: 1,
							label: 'Breakfast Options',
							amenitygroupid: 178,
							values: [
								{
									listid: 181,
									sortorder: 1,
									listvalue: 'Continental',
								},
								{
									listid: 182,
									sortorder: 2,
									listvalue: 'Breakfast Menu',
								},
								{
									listid: 183,
									sortorder: 3,
									listvalue: 'Breakfast Buffet',
								},
								{
									listid: 184,
									sortorder: 4,
									listvalue: 'No Breakfast',
								},
								{
									listid: 185,
									sortorder: 5,
									listvalue: 'Poptarts',
								},
							],
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Dropdown',
							numeric: false,
							shortname: 'bkfst',
							array: true,
							fieldid: 686,
							typeid: 7,
							uniquename: 'accommodationamenities_bkfst',
							doc: {
								listid: 181,
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'Continental',
								label: 'Breakfast Options',
								shortname: 'bkfst',
								amenitygroupid: 178,
								digits: 0,
								fieldid: 686,
								typeid: 7,
								type: 'Dropdown',
								value_raw: {
									listid: 181,
									value: 'Continental',
								},
								value_string: 'Continental',
								uniquename:
									'accommodationamenities_bkfst',
							},
							localeLabel: 'Breakfast Options',
						},
					],
					hasDoc: [true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Guest Room Details',
						},
					],
					amenitytabid: 1040,
					sortorder: 57,
					amenitygroupname: 'Guest Room Details',
					amenitygroupid: 94,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: '1 Date field',
								},
							],
							description: 'date',
							sortorder: 1,
							label: '1 Date field',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Date',
							numeric: false,
							shortname: 'onedatefld',
							array: false,
							fieldid: 527,
							typeid: 2,
							uniquename:
								'accommodationamenities_onedatefld',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: '2020-07-15',
								label: '1 Date field',
								shortname: 'onedatefld',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 527,
								typeid: 2,
								type: 'Date',
								value_raw: '2020-07-15T00:00:00.000Z',
								value_string: '07/15/2020',
								uniquename:
									'accommodationamenities_onedatefld',
							},
							localeLabel: '1 Date field',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Airport Shuttle',
								},
							],
							sortorder: 3,
							label: 'Airport Shuttle',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'shuttle',
							array: false,
							fieldid: 516,
							typeid: 11,
							uniquename:
								'accommodationamenities_shuttle',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Airport Shuttle',
								shortname: 'shuttle',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 516,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_shuttle',
							},
							localeLabel: 'Airport Shuttle',
						},
						{
							sortorder: 6,
							label: 'Concierge Services',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'concierge',
							array: false,
							fieldid: 517,
							typeid: 11,
							uniquename:
								'accommodationamenities_concierge',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Concierge Services',
								shortname: 'concierge',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 517,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_concierge',
							},
							localeLabel: 'Concierge Services',
						},
						{
							sortorder: 12,
							label: 'On-Demand Movies',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'paymovies',
							array: false,
							fieldid: 260,
							typeid: 11,
							uniquename:
								'accommodationamenities_paymovies',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'On-Demand Movies',
								shortname: 'paymovies',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 260,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_paymovies',
							},
							localeLabel: 'On-Demand Movies',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Pottery',
								},
							],
							sortorder: 14,
							label: 'Pottery',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'pottery',
							array: false,
							fieldid: 663,
							typeid: 11,
							uniquename:
								'accommodationamenities_pottery',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Pottery',
								shortname: 'pottery',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 663,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_pottery',
							},
							localeLabel: 'Pottery',
						},
						{
							description:
								'Spa Bathrooms are an option in guestrooms',
							sortorder: 19,
							label: 'Spa Bathrooms',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'spabath',
							array: false,
							fieldid: 506,
							typeid: 11,
							uniquename:
								'accommodationamenities_spabath',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Spa Bathrooms',
								shortname: 'spabath',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 506,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_spabath',
							},
							localeLabel: 'Spa Bathrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Turn Down Service',
								},
							],
							description:
								"Imagine returning to your beautifully appointed room, where the bed is expertly prepared with plush linens and sumptuous pillows, ready to envelop you in a cocoon of softness. We'll also provide a selection of thoughtful amenities, such as refreshing bottled water, sweet treats, or aromatic scents, to enhance your relaxation.",
							sortorder: 25,
							label: 'Turn Down Service',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'turn',
							array: false,
							fieldid: 722,
							typeid: 11,
							uniquename: 'accommodationamenities_turn',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Turn Down Service',
								shortname: 'turn',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 722,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_turn',
							},
							localeLabel: 'Turn Down Service',
						},
					],
					hasDoc: [true, true, true, true, true, true, true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Test SubCat',
						},
					],
					amenitytabid: 1040,
					sortorder: 108,
					amenitygroupname: 'Test SubCat',
					amenitygroupid: 163,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'miami2',
								},
							],
							sortorder: 1,
							label: 'miami2',
							amenitygroupid: 163,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'miami',
							array: false,
							fieldid: 690,
							typeid: 11,
							uniquename: 'accommodationamenities_miami',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'miami2',
								shortname: 'miami',
								amenitygroupid: 163,
								digits: 0,
								fieldid: 690,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_miami',
							},
							localeLabel: 'miami2',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'adacompliance',
			amenitytabname: 'ADA Compliance',
			amenitytabid: 1057,
			sortorder: 4,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Accessibility',
						},
					],
					amenitytabid: 1057,
					sortorder: 2,
					amenitygroupname: 'Accessibility',
					amenitygroupid: 143,
					fields: [
						{
							sortorder: 2,
							label: 'Elevator',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'ele',
							array: false,
							fieldid: 480,
							typeid: 11,
							uniquename: 'adacompliance_ele',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Elevator',
								shortname: 'ele',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 480,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_ele',
							},
							localeLabel: 'Elevator',
						},
						{
							sortorder: 3,
							label: 'Number of Handicap Parking Spaces',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'num',
							array: false,
							fieldid: 479,
							typeid: 4,
							uniquename: 'adacompliance_num',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '10',
								label: 'Number of Handicap Parking Spaces',
								shortname: 'num',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 479,
								typeid: 4,
								type: 'Number',
								value_raw: 10,
								value_string: '10',
								uniquename: 'adacompliance_num',
							},
							localeLabel:
								'Number of Handicap Parking Spaces',
						},
						{
							sortorder: 4,
							label: 'Number of Wheelchair Accessible Restrooms',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'whl',
							array: false,
							fieldid: 481,
							typeid: 4,
							uniquename: 'adacompliance_whl',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '20',
								label: 'Number of Wheelchair Accessible Restrooms',
								shortname: 'whl',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 481,
								typeid: 4,
								type: 'Number',
								value_raw: 20,
								value_string: '20',
								uniquename: 'adacompliance_whl',
							},
							localeLabel:
								'Number of Wheelchair Accessible Restrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Service Animals permitted',
								},
							],
							sortorder: 6,
							label: 'Service Animals permitted',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'servicedog',
							array: false,
							fieldid: 644,
							typeid: 11,
							uniquename: 'adacompliance_servicedog',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Service Animals permitted',
								shortname: 'servicedog',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 644,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_servicedog',
							},
							localeLabel: 'Service Animals permitted',
						},
						{
							description:
								'Does this property have access for guest in wheelchairs? ',
							sortorder: 7,
							label: 'Wheelchair Accessible',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'wc',
							array: false,
							fieldid: 473,
							typeid: 11,
							uniquename: 'adacompliance_wc',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Wheelchair Accessible',
								shortname: 'wc',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 473,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_wc',
							},
							localeLabel: 'Wheelchair Accessible',
						},
					],
					hasDoc: [true, true, true, true, true],
				},
				{
					amenitytabid: 1057,
					sortorder: 84,
					amenitygroupname: 'Public Accommodations',
					amenitygroupid: 144,
					fields: [
						{
							description:
								'Does the property provide access to blind and visually impaired guests?',
							sortorder: 1,
							label: 'Blind and Visually Impaired Services',
							amenitygroupid: 144,
							values: [
								{
									listid: 143,
									sortorder: 1,
									listvalue:
										'Large Print Format Material',
								},
								{
									listid: 144,
									sortorder: 2,
									listvalue: 'Verbal Instructions',
								},
								{
									listid: 145,
									sortorder: 3,
									listvalue: 'Brail Materials',
								},
							],
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Multi-Select',
							numeric: false,
							shortname: 'bvi',
							array: true,
							fieldid: 474,
							typeid: 12,
							uniquename: 'adacompliance_bvi',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								valuearray: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								label: 'Blind and Visually Impaired Services',
								shortname: 'bvi',
								amenitygroupid: 144,
								digits: 0,
								fieldid: 474,
								typeid: 12,
								type: 'Multi-Select',
								value_raw: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								value_string:
									'Large Print Format Material, Verbal Instructions, Brail Materials',
								uniquename: 'adacompliance_bvi',
							},
							localeLabel:
								'Blind and Visually Impaired Services',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'diningandentertainment',
			amenitytabname: 'Dining & Entertainment',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Dining & Entertainment',
				},
			],
			amenitytabid: 4,
			sortorder: 17,
			groups: [
				{
					amenitytabid: 4,
					sortorder: 48,
					amenitygroupname: 'General Information',
					amenitygroupid: 128,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Family Friendly?',
								},
							],
							sortorder: 1,
							label: 'Family Friendly?',
							amenitygroupid: 128,
							tabshortname: 'diningandentertainment',
							amenitytabid: 4,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'familyfriendly',
							array: false,
							fieldid: 388,
							typeid: 11,
							uniquename:
								'diningandentertainment_familyfriendly',
							doc: {
								tabshortname: 'diningandentertainment',
								amenitytabid: 4,
								value: 'true',
								label: 'Family Friendly?',
								shortname: 'familyfriendly',
								amenitygroupid: 128,
								digits: 0,
								fieldid: 388,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'diningandentertainment_familyfriendly',
							},
							localeLabel: 'Family Friendly?',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'hoursofoperation',
			amenitytabname: 'Hours of Operation',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Hours of Operation',
				},
			],
			amenitytabid: 1082,
			sortorder: 30,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Opening_Hours',
						},
					],
					amenitytabid: 1082,
					sortorder: 77,
					amenitygroupname: 'Opening_Hours',
					amenitygroupid: 180,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Current Hours',
								},
							],
							sortorder: 1,
							label: 'Current Hours',
							amenitygroupid: 180,
							tabshortname: 'hoursofoperation',
							amenitytabid: 1082,
							fieldtype: 'Text',
							numeric: false,
							shortname: 'currenthours',
							array: false,
							fieldid: 651,
							typeid: 8,
							uniquename: 'hoursofoperation_currenthours',
							doc: {
								tabshortname: 'hoursofoperation',
								amenitytabid: 1082,
								value: 'Call ahead or check website',
								label: 'Current Hours',
								shortname: 'currenthours',
								amenitygroupid: 180,
								digits: 0,
								fieldid: 651,
								typeid: 8,
								type: 'Text',
								value_raw:
									'Call ahead or check website',
								value_string:
									'Call ahead or check website',
								uniquename:
									'hoursofoperation_currenthours',
							},
							localeLabel: 'Current Hours',
						},
					],
					hasDoc: [true],
				},
			],
		},
	],
	media: [
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
	],
	similar: [
		{
			title: 'Offers',
			data: offerData,
		},
	],
};

export const tourDetailTestData: ListingDetailType = {
	recid: 43543,
	title: '23 Miles of Mexican Food',
	region: 'Tucson',
	primaryCategory: {
		subcatid: 8163,
		subcatname: 'Food Tour',
		catname: 'Tours',
		catid: 592,
	},
	weburl: 'https://www.simpleviewinc.com',
	duration: '3 Hours and 30 Minutes',
	address: '4050 E Carne Asada Pl Tucson, AZ 85718',
	tripAdvisor: {
		rating: 4,
		rankText: 'Ranked #4 of 142 hotels in Tucson',
		reviewCount: 2970,
		reviewLink: 'https://www.simpleviewinc.com',
	},
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
	latitude: 32.289116,
	longitude: -110.954,
	media: [
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
	],
};

export const restaurantDetailTestData: ListingDetailType = {
	recid: 43543,
	title: 'Contigo Latin Kitchen',
	region: 'Eastside',
	primaryCategory: {
		subcatid: 2839,
		subcatname: 'Latin American',
		catname: 'Restaurants',
		catid: 22,
	},
	weburl: 'http://www.simpleviewinc.com',
	priceScale: 3,
	address: '3770 E Sunrise Dr, Tucson, AZ 85718',
	phone: '(520) 299-1540',
	email: 'test@simpleviewinc.com',
	hoursOfOperation: [
		{
			days: 'Mon',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Tue',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Wed',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Thu',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Fri',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Sat',
			hours: '10:00 AM - 10:00 PM',
		},
		{
			days: 'Sun',
			hours: 'Closed',
		},
	],
	tripAdvisor: {
		rating: 4,
		rankText: 'Ranked #4 of 142 hotels in Tucson',
		reviewCount: 2970,
		reviewLink: 'https://www.simpleviewinc.com',
	},
	social: [
		{
			fieldname: 'URL',
			value: 'https://twitter.com/simpleview',
			smfieldid: 1,
			smserviceid: 1,
		},
		{
			fieldname: 'URL',
			value: 'https://www.facebook.com/simpleview',
			smfieldid: 1,
			smserviceid: 4,
		},
		{
			fieldname: 'URL',
			value: 'https://www.instagram.com/Simpleview_Inc',
			smfieldid: 7,
			smserviceid: 13,
		},
	],
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
	latitude: 32.289116,
	longitude: -110.925,
	amenityTree: [
		{
			tabshortname: 'accommodationamenities',
			amenitytabname: 'Accommodations',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Accommodations',
				},
			],
			amenitytabid: 1040,
			sortorder: 1,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'General',
						},
					],
					amenitytabid: 1040,
					sortorder: 42,
					amenitygroupname: 'General',
					amenitygroupid: 178,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Breakfast Options',
								},
							],
							description:
								'What breakfast options are available',
							sortorder: 1,
							label: 'Breakfast Options',
							amenitygroupid: 178,
							values: [
								{
									listid: 181,
									sortorder: 1,
									listvalue: 'Continental',
								},
								{
									listid: 182,
									sortorder: 2,
									listvalue: 'Breakfast Menu',
								},
								{
									listid: 183,
									sortorder: 3,
									listvalue: 'Breakfast Buffet',
								},
								{
									listid: 184,
									sortorder: 4,
									listvalue: 'No Breakfast',
								},
								{
									listid: 185,
									sortorder: 5,
									listvalue: 'Poptarts',
								},
							],
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Dropdown',
							numeric: false,
							shortname: 'bkfst',
							array: true,
							fieldid: 686,
							typeid: 7,
							uniquename: 'accommodationamenities_bkfst',
							doc: {
								listid: 181,
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'Continental',
								label: 'Breakfast Options',
								shortname: 'bkfst',
								amenitygroupid: 178,
								digits: 0,
								fieldid: 686,
								typeid: 7,
								type: 'Dropdown',
								value_raw: {
									listid: 181,
									value: 'Continental',
								},
								value_string: 'Continental',
								uniquename:
									'accommodationamenities_bkfst',
							},
							localeLabel: 'Breakfast Options',
						},
					],
					hasDoc: [true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Guest Room Details',
						},
					],
					amenitytabid: 1040,
					sortorder: 57,
					amenitygroupname: 'Guest Room Details',
					amenitygroupid: 94,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: '1 Date field',
								},
							],
							description: 'date',
							sortorder: 1,
							label: '1 Date field',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Date',
							numeric: false,
							shortname: 'onedatefld',
							array: false,
							fieldid: 527,
							typeid: 2,
							uniquename:
								'accommodationamenities_onedatefld',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: '2020-07-15',
								label: '1 Date field',
								shortname: 'onedatefld',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 527,
								typeid: 2,
								type: 'Date',
								value_raw: '2020-07-15T00:00:00.000Z',
								value_string: '07/15/2020',
								uniquename:
									'accommodationamenities_onedatefld',
							},
							localeLabel: '1 Date field',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Airport Shuttle',
								},
							],
							sortorder: 3,
							label: 'Airport Shuttle',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'shuttle',
							array: false,
							fieldid: 516,
							typeid: 11,
							uniquename:
								'accommodationamenities_shuttle',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Airport Shuttle',
								shortname: 'shuttle',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 516,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_shuttle',
							},
							localeLabel: 'Airport Shuttle',
						},
						{
							sortorder: 6,
							label: 'Concierge Services',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'concierge',
							array: false,
							fieldid: 517,
							typeid: 11,
							uniquename:
								'accommodationamenities_concierge',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Concierge Services',
								shortname: 'concierge',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 517,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_concierge',
							},
							localeLabel: 'Concierge Services',
						},
						{
							sortorder: 12,
							label: 'On-Demand Movies',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'paymovies',
							array: false,
							fieldid: 260,
							typeid: 11,
							uniquename:
								'accommodationamenities_paymovies',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'On-Demand Movies',
								shortname: 'paymovies',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 260,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_paymovies',
							},
							localeLabel: 'On-Demand Movies',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Pottery',
								},
							],
							sortorder: 14,
							label: 'Pottery',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'pottery',
							array: false,
							fieldid: 663,
							typeid: 11,
							uniquename:
								'accommodationamenities_pottery',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Pottery',
								shortname: 'pottery',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 663,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_pottery',
							},
							localeLabel: 'Pottery',
						},
						{
							description:
								'Spa Bathrooms are an option in guestrooms',
							sortorder: 19,
							label: 'Spa Bathrooms',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'spabath',
							array: false,
							fieldid: 506,
							typeid: 11,
							uniquename:
								'accommodationamenities_spabath',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Spa Bathrooms',
								shortname: 'spabath',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 506,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_spabath',
							},
							localeLabel: 'Spa Bathrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Turn Down Service',
								},
							],
							description:
								"Imagine returning to your beautifully appointed room, where the bed is expertly prepared with plush linens and sumptuous pillows, ready to envelop you in a cocoon of softness. We'll also provide a selection of thoughtful amenities, such as refreshing bottled water, sweet treats, or aromatic scents, to enhance your relaxation.",
							sortorder: 25,
							label: 'Turn Down Service',
							amenitygroupid: 94,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'turn',
							array: false,
							fieldid: 722,
							typeid: 11,
							uniquename: 'accommodationamenities_turn',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'Turn Down Service',
								shortname: 'turn',
								amenitygroupid: 94,
								digits: 0,
								fieldid: 722,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_turn',
							},
							localeLabel: 'Turn Down Service',
						},
					],
					hasDoc: [true, true, true, true, true, true, true],
				},
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Test SubCat',
						},
					],
					amenitytabid: 1040,
					sortorder: 108,
					amenitygroupname: 'Test SubCat',
					amenitygroupid: 163,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'miami2',
								},
							],
							sortorder: 1,
							label: 'miami2',
							amenitygroupid: 163,
							tabshortname: 'accommodationamenities',
							amenitytabid: 1040,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'miami',
							array: false,
							fieldid: 690,
							typeid: 11,
							uniquename: 'accommodationamenities_miami',
							doc: {
								tabshortname: 'accommodationamenities',
								amenitytabid: 1040,
								value: 'true',
								label: 'miami2',
								shortname: 'miami',
								amenitygroupid: 163,
								digits: 0,
								fieldid: 690,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'accommodationamenities_miami',
							},
							localeLabel: 'miami2',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'adacompliance',
			amenitytabname: 'ADA Compliance',
			amenitytabid: 1057,
			sortorder: 4,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Accessibility',
						},
					],
					amenitytabid: 1057,
					sortorder: 2,
					amenitygroupname: 'Accessibility',
					amenitygroupid: 143,
					fields: [
						{
							sortorder: 2,
							label: 'Elevator',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'ele',
							array: false,
							fieldid: 480,
							typeid: 11,
							uniquename: 'adacompliance_ele',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Elevator',
								shortname: 'ele',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 480,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_ele',
							},
							localeLabel: 'Elevator',
						},
						{
							sortorder: 3,
							label: 'Number of Handicap Parking Spaces',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'num',
							array: false,
							fieldid: 479,
							typeid: 4,
							uniquename: 'adacompliance_num',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '10',
								label: 'Number of Handicap Parking Spaces',
								shortname: 'num',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 479,
								typeid: 4,
								type: 'Number',
								value_raw: 10,
								value_string: '10',
								uniquename: 'adacompliance_num',
							},
							localeLabel:
								'Number of Handicap Parking Spaces',
						},
						{
							sortorder: 4,
							label: 'Number of Wheelchair Accessible Restrooms',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Number',
							numeric: true,
							shortname: 'whl',
							array: false,
							fieldid: 481,
							typeid: 4,
							uniquename: 'adacompliance_whl',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: '20',
								label: 'Number of Wheelchair Accessible Restrooms',
								shortname: 'whl',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 481,
								typeid: 4,
								type: 'Number',
								value_raw: 20,
								value_string: '20',
								uniquename: 'adacompliance_whl',
							},
							localeLabel:
								'Number of Wheelchair Accessible Restrooms',
						},
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Service Animals permitted',
								},
							],
							sortorder: 6,
							label: 'Service Animals permitted',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'servicedog',
							array: false,
							fieldid: 644,
							typeid: 11,
							uniquename: 'adacompliance_servicedog',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Service Animals permitted',
								shortname: 'servicedog',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 644,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_servicedog',
							},
							localeLabel: 'Service Animals permitted',
						},
						{
							description:
								'Does this property have access for guest in wheelchairs? ',
							sortorder: 7,
							label: 'Wheelchair Accessible',
							amenitygroupid: 143,
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'wc',
							array: false,
							fieldid: 473,
							typeid: 11,
							uniquename: 'adacompliance_wc',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								value: 'true',
								label: 'Wheelchair Accessible',
								shortname: 'wc',
								amenitygroupid: 143,
								digits: 0,
								fieldid: 473,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename: 'adacompliance_wc',
							},
							localeLabel: 'Wheelchair Accessible',
						},
					],
					hasDoc: [true, true, true, true, true],
				},
				{
					amenitytabid: 1057,
					sortorder: 84,
					amenitygroupname: 'Public Accommodations',
					amenitygroupid: 144,
					fields: [
						{
							description:
								'Does the property provide access to blind and visually impaired guests?',
							sortorder: 1,
							label: 'Blind and Visually Impaired Services',
							amenitygroupid: 144,
							values: [
								{
									listid: 143,
									sortorder: 1,
									listvalue:
										'Large Print Format Material',
								},
								{
									listid: 144,
									sortorder: 2,
									listvalue: 'Verbal Instructions',
								},
								{
									listid: 145,
									sortorder: 3,
									listvalue: 'Brail Materials',
								},
							],
							tabshortname: 'adacompliance',
							amenitytabid: 1057,
							fieldtype: 'Multi-Select',
							numeric: false,
							shortname: 'bvi',
							array: true,
							fieldid: 474,
							typeid: 12,
							uniquename: 'adacompliance_bvi',
							doc: {
								tabshortname: 'adacompliance',
								amenitytabid: 1057,
								valuearray: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								label: 'Blind and Visually Impaired Services',
								shortname: 'bvi',
								amenitygroupid: 144,
								digits: 0,
								fieldid: 474,
								typeid: 12,
								type: 'Multi-Select',
								value_raw: [
									{
										listid: 143,
										value: 'Large Print Format Material',
									},
									{
										listid: 144,
										value: 'Verbal Instructions',
									},
									{
										listid: 145,
										value: 'Brail Materials',
									},
								],
								value_string:
									'Large Print Format Material, Verbal Instructions, Brail Materials',
								uniquename: 'adacompliance_bvi',
							},
							localeLabel:
								'Blind and Visually Impaired Services',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'diningandentertainment',
			amenitytabname: 'Dining & Entertainment',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Dining & Entertainment',
				},
			],
			amenitytabid: 4,
			sortorder: 17,
			groups: [
				{
					amenitytabid: 4,
					sortorder: 48,
					amenitygroupname: 'General Information',
					amenitygroupid: 128,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Family Friendly?',
								},
							],
							sortorder: 1,
							label: 'Family Friendly?',
							amenitygroupid: 128,
							tabshortname: 'diningandentertainment',
							amenitytabid: 4,
							fieldtype: 'Yes/No',
							numeric: false,
							shortname: 'familyfriendly',
							array: false,
							fieldid: 388,
							typeid: 11,
							uniquename:
								'diningandentertainment_familyfriendly',
							doc: {
								tabshortname: 'diningandentertainment',
								amenitytabid: 4,
								value: 'true',
								label: 'Family Friendly?',
								shortname: 'familyfriendly',
								amenitygroupid: 128,
								digits: 0,
								fieldid: 388,
								typeid: 11,
								type: 'Yes/No',
								value_raw: true,
								value_string: 'Yes',
								uniquename:
									'diningandentertainment_familyfriendly',
							},
							localeLabel: 'Family Friendly?',
						},
					],
					hasDoc: [true],
				},
			],
		},
		{
			tabshortname: 'hoursofoperation',
			amenitytabname: 'Hours of Operation',
			altlabels: [
				{
					displayname: 'English',
					locale: 'en-US',
					value: 'Hours of Operation',
				},
			],
			amenitytabid: 1082,
			sortorder: 30,
			groups: [
				{
					altlabels: [
						{
							displayname: 'English',
							locale: 'en-US',
							value: 'Opening_Hours',
						},
					],
					amenitytabid: 1082,
					sortorder: 77,
					amenitygroupname: 'Opening_Hours',
					amenitygroupid: 180,
					fields: [
						{
							altlabels: [
								{
									displayname: 'English',
									locale: 'en-US',
									value: 'Current Hours',
								},
							],
							sortorder: 1,
							label: 'Current Hours',
							amenitygroupid: 180,
							tabshortname: 'hoursofoperation',
							amenitytabid: 1082,
							fieldtype: 'Text',
							numeric: false,
							shortname: 'currenthours',
							array: false,
							fieldid: 651,
							typeid: 8,
							uniquename: 'hoursofoperation_currenthours',
							doc: {
								tabshortname: 'hoursofoperation',
								amenitytabid: 1082,
								value: 'Call ahead or check website',
								label: 'Current Hours',
								shortname: 'currenthours',
								amenitygroupid: 180,
								digits: 0,
								fieldid: 651,
								typeid: 8,
								type: 'Text',
								value_raw:
									'Call ahead or check website',
								value_string:
									'Call ahead or check website',
								uniquename:
									'hoursofoperation_currenthours',
							},
							localeLabel: 'Current Hours',
						},
					],
					hasDoc: [true],
				},
			],
		},
	],
	similar: [
		{
			title: 'Offers',
			data: offerData,
		},
	],
	media: [
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
		{
			id: '138_3_10613',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1440px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '1024px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'webp',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '640px',
					imageFormat: 'jpg',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'avif',
				},
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					imageFormat: 'webp',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 640,
				height: 996,
			},
			altText: 'SC Pride',
			loading: 'eager',
		},
	],
};
