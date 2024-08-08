import { OfferType } from '../../../types/LEO/OfferType';

const offerData: OfferType[] = [
	{
		updated: '2024-05-12 07:00:00',
		recid: '400',
		title: 'Simpleview Offer 1',
		title_sort: 'simpleview offer 1',
		description: 'A test event for the CMS component Library',
		offerlink: 'http://simpleviewinc.com',
		primary_site: 'primary',
		sites: ['cms', 'primary'],
		categories: [
			{
				categoryname: 'Simpleview Test Data',
				categoryid: 100,
			},
			{
				categoryname: 'Simpleview Offer Test Data',
				categoryid: 301,
			},
		],
		acctid: 15,
		custom: {},
		medianame: 'Test Offer',
		mediatype: 'Image',
		mediaurl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/rc/067_3_10018_jpeg_2ecce0c5-253d-4ae5-8dcc-134becc759cf.jpg',
		mediaid: 600,
		media: [
			{
				mediaurl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/rc/067_3_10018_jpeg_2ecce0c5-253d-4ae5-8dcc-134becc759cf.jpg',
				medianame: 'Test Offer',
				mediatype: 'Image',
			},
			{
				mediaurl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/rc/3171_TranquiloGolfCourseatFourSeasonsResortOrlando_2030_38ed10b0_c6e4_42f8_8411_514ad2404d6a_fff09f2f-f9a3-40e6-9789-7c9972b3fcb3.jpg',
				medianame: 'Test Offer 2',
				mediatype: 'Image',
			},
		],
		source: 'crm',
		personas_ids: [''],
		filter_tags: [''],
		redeemstart: '2024-08-10 07:00:00',
		redeemend: '2024-08-12 07:00:00',
		poststart: '2024-08-10 07:00:00',
		postend: '2024-08-12 07:00:00',
		listings_ids: [200],
		qualityScore: 0,
		slug: 'simpleview-offer-1',
		url: '/coupon/simpleview-offer-1/400',
		listings: [
			{
				_id: '663ba5dd359a4edd79291481',
				address1: '8950 N. Oracle Road',
				region: 'Southwest',
				city: 'Tucson',
				acctid: 1069,
				recid: 1643,
				title: 'Simpleview',
				primary_category: {
					primary: true,
					subcatid: 1056,
					subcatname: 'Attraction',
					catname: 'Tourism',
					catid: 262,
				},
				hasYelp: true,
				hasTripAdvisor: true,
				isListing: true,
				url: '/listings/simpleviewinc/199',
				genericUrl: '/listings/simpleviewinc/199',
				detailURL: '/listings/simpleviewinc/199',
				absolute_url:
					'https://www.simpleviewinc.com/listings/simpleviewinc/199',
				absolute_primary_url:
					'https://www.simpleviewinc.com/listings/simpleviewinc/199',
			},
		],
		couponid: 999,
	},
];

export default offerData;
