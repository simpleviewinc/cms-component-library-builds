import {
	DataType,
	CategoryMap,
	SocialMediaLinkType,
} from '../types/data-types';
import { WeatherAPIResponse } from '../types/weather';

export const listingsCategoryMap: CategoryMap = {
	accommodation: [1],
	restaurant: [2],
	attraction: [3],
	tour: [4],
};

export const accommodation: DataType = {
	_id: 'K239854BH5',
	recid: 11,
	type: 'listing',
	title: 'Hilton El Conquistador Golf Resort and Spa',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	asset: {
		_id: 'K239854BH6',
		type: 'image',
		altText:
			'The Hilton El Conquistador Golf Resort and Spa in Oro Valley',
		thumbnail:
			'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=4140&q=80',
	},
	link: { url: '/listing/hilton-el-conquistador-golf-resort-spa/1' },
	primary_cat: {
		id: 1,
		title: 'Accommodation',
	},
	subcats: [
		{
			id: 1,
			title: 'Hotel Resort',
		},
	],
	region: {
		id: 1,
		title: 'Oro Valley',
	},
	rating: {
		link: 'https://www.tripadvisor.com/Hotel_Review-g60950-d74588-Reviews-El_Conquistador_Tucson_A_Hilton_Resort-Tucson_Arizona.html',
		rating: 4.5,
		image: 'https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-41254-5.svg',
	},
	isDTN: true,
	icon: 'game-console-handheld',
	amenities: [
		{
			tabshortname: 'hotels',
			amenitytabid: 1,
			valuearray: [],
			value: 'true',
			label: 'Pet Friendly',
			shortname: 'petfriendly',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 22,
			typeid: 11,
			icon: {
				name: 'paw',
				appearance: 'regular',
			},
		},
		{
			tabshortname: 'hotels',
			amenitytabid: 1,
			value: 'true',
			label: 'Pool',
			shortname: 'pool',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 23,
			typeid: 11,
			icon: {
				name: 'water-ladder',
				appearance: 'regular',
			},
		},
		{
			tabshortname: 'hotels',
			amenitytabid: 1,
			value: 'true',
			label: 'Free Breakfast',
			shortname: 'freebreakfast',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 24,
			typeid: 11,
			icon: {
				name: 'utensils',
				appearance: 'regular',
			},
		},
	],
};

export const bookDirect: DataType = {
	_id: 'K239854BH5',
	recid: 2,
	type: 'listing',
	title: 'Hilton El Conquistador Golf Resort and Spa',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	asset: {
		_id: 'K239854BH7',
		type: 'image',
		altText:
			'The Hilton El Conquistador Golf Resort and Spa in Oro Valley',
		thumbnail:
			'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=4140&q=80',
	},
	link: { url: '/listing/hilton-el-conquistador-golf-resort-spa/1' },
	primary_cat: {
		id: 1,
		title: 'Accommodation',
	},
	subcats: [
		{
			id: 1,
			title: 'Hotel Resort',
		},
	],
	region: {
		id: 1,
		title: 'Oro Valley',
	},
	rating: {
		link: 'https://www.tripadvisor.com/Hotel_Review-g60950-d74588-Reviews-El_Conquistador_Tucson_A_Hilton_Resort-Tucson_Arizona.html',
		rating: 4.5,
		image: 'https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-41254-5.svg',
	},
	booking: {
		booking_price_avg: 202,
		booking_price_total: 606,
		booking_full: {
			property_id: '1',
			suppliers: [
				{
					redirect_url: 'http://www.simpleviewinc.com',
					date_options: [
						{
							start_date: '2024-05-08',
							end_date: '2024-05-11',
							occupancies: [
								{
									options: [
										{
											rate: {
												total: 606,
												average: 202,
											},
										},
									],
								},
							],
						},
					],
				},
			],
		},
	},
	icon: 'game-console-handheld',
	amenities: [
		{
			tabshortname: 'hotels',
			amenitytabid: 1,
			valuearray: [],
			value: 'true',
			label: 'Pet Friendly',
			shortname: 'petfriendly',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 22,
			typeid: 11,
			icon: {
				name: 'paw',
				appearance: 'regular',
			},
		},
		{
			tabshortname: 'hotels',
			amenitytabid: 1,
			value: 'true',
			label: 'Pool',
			shortname: 'pool',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 23,
			typeid: 11,
			icon: {
				name: 'water-ladder',
				appearance: 'regular',
			},
		},
		{
			tabshortname: 'hotels',
			amenitytabid: 1,
			value: 'true',
			label: 'Free Breakfast',
			shortname: 'freebreakfast',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 24,
			typeid: 11,
			icon: {
				name: 'utensils',
				appearance: 'regular',
			},
		},
	],
};

export const restaurant: DataType = {
	_id: 'SWFH4H224098',
	recid: 3,
	type: 'listing',
	title: 'Contigo Latin Kitchen',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	link: { url: '/listing/contigo-latin-kitchen/2' },
	asset: {
		_id: 'K239854BH8',
		type: 'image',
		altText:
			'Contigo Latin Kitchen at La Paloma Golf Resort and Spa',
		thumbnail:
			'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	primary_cat: {
		id: 2,
		title: 'Restaurants',
	},
	subcats: [
		{
			id: 2,
			title: 'Latin American',
		},
	],
	region: {
		id: 2,
		title: 'Eastside',
	},
	rating: {
		link: 'https://www.tripadvisor.com/Restaurant_Review-g31352-d10000000-Reviews-Contigo_Latin_Kitchen_at_La_Paloma_Golf_Resort_and_Spa-Tucson_Arizona.html',
		rating: 4.5,
		image: 'https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-41254-5.svg',
	},
	price: {
		value: 3,
		text: '$$$',
	},
	icon: 'meteor',
	amenities: [
		{
			tabshortname: 'restaurants',
			amenitytabid: 1,
			valuearray: [],
			value: 'true',
			label: 'Outdoor Seating',
			shortname: 'outdoorseating',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 22,
			typeid: 11,
			icon: {
				name: 'table-picnic',
				appearance: 'regular',
			},
		},
		{
			tabshortname: 'restaurants',
			amenitytabid: 1,
			value: 'true',
			label: 'Take Out',
			shortname: 'takeout',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 23,
			typeid: 11,
			icon: {
				name: 'bag-shopping',
				appearance: 'regular',
			},
		},
		{
			tabshortname: 'restaurants',
			amenitytabid: 1,
			value: 'true',
			label: 'Delivery',
			shortname: 'delivery',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 24,
			typeid: 11,
			icon: {
				name: 'car-side',
				appearance: 'regular',
			},
		},
		{
			tabshortname: 'restaurants',
			amenitytabid: 1,
			value: 'true',
			label: 'Free Parking',
			shortname: 'freeparking',
			amenitygroupid: 2,
			digits: 0,
			fieldid: 25,
			typeid: 11,
			icon: {
				name: 'circle-parking',
				appearance: 'regular',
			},
		},
	],
};

export const attraction: DataType = {
	_id: 'ASDNFO234U09',
	recid: 4,
	type: 'listing',
	title: 'Topgolf Range & Restaurant',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	link: { url: '/listing/topgolf/3' },
	asset: {
		_id: 'ASDNFO234U10',
		type: 'image',
		thumbnail:
			'https://images.unsplash.com/photo-1550707227-6140ec0a5044?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2748&q=80',
	},
	primary_cat: {
		id: 3,
		title: 'Attraction',
	},
	subcats: [
		{
			id: 3,
			title: 'Golf',
		},
		{
			id: 4,
			title: 'Sports',
		},
		{
			id: 5,
			title: 'Entertainment',
		},
		{
			id: 6,
			title: 'Family Friendly',
		},
		{
			id: 7,
			title: 'Nightlife',
		},
	],
	region: {
		id: 3,
		title: 'Marana',
	},
	rating: {
		link: 'https://www.tripadvisor.com/Restaurant_Review-g31352-d10000000-Reviews-Contigo_Latin_Kitchen_at_La_Paloma_Golf_Resort_and_Spa-Tucson_Arizona.html',
		rating: 4.5,
		image: 'https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-41254-5.svg',
	},
	price: {
		value: 3,
		text: '$$$',
	},
	icon: 'octagon',
};

export const tour: DataType = {
	_id: '0824093498GH',
	recid: 5,
	type: 'listing',
	title: 'Mexican Food Tour',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	link: { url: '/listing/mexican-food-tour/4' },
	asset: {
		_id: '0824093498HI',
		type: 'image',
		altText: 'Mexican Food Tour',
		thumbnail:
			'https://images.unsplash.com/photo-1528605248644-14dd04022da1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	primary_cat: {
		id: 4,
		title: 'Tour',
	},
	subcats: [
		{
			id: 10,
			title: 'Food Tour',
		},
		{
			id: 11,
			title: 'Bike Friendly',
		},
		{
			id: 12,
			title: 'Family Friendly',
		},
	],
	region: {
		id: 4,
		title: 'Tucson',
	},
	rating: {
		link: 'https://www.tripadvisor.com/Restaurant_Review-g31352-d10000000-Reviews-Contigo_Latin_Kitchen_at_La_Paloma_Golf_Resort_and_Spa-Tucson_Arizona.html',
		rating: 4.5,
		image: 'https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-41254-5.svg',
	},
	time_range: '3 Hours and 30 Mins.',
	icon: 'cowbell-more',
};

export const event: DataType = {
	_id: '4088354HUG34',
	recid: 6,
	type: 'event',
	title: 'The 1975 At Their Very Best Featuring Phoebe Bridgers',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	link: {
		url: '/event/the-1975-at-their-very-best-featuring-phoebe-bridgers/1',
	},
	asset: {
		_id: '4088354HUG35',
		type: 'image',
		thumbnail:
			'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	cat: {
		id: 4,
		title: 'Concerts',
	},
	venue: {
		id: 4,
		title: 'Tucson Music Hall',
		url: '/listing/tuscon-music-hall',
	},
	nextDate: '2023-02-13T21:00:41.525Z',
	startDate: '2023-02-13T21:00:41.525Z',
	endDate: '2023-02-15T21:00:41.525Z',
	tickets_link:
		'https://www.ticketmaster.com/the-1975-at-their-very-best-featuring-phoebe-bridgers-tucson-arizona-02-13-2023/event/1C0057E1E1E5E1E1',
	icon: 'cloud-bolt-moon',
};

export const blog: DataType = {
	_id: '092454Y89G',
	recid: 7,
	type: 'blog',
	title: '11 Best Brunch Spots Around Tucson Eastside',
	link: {
		url: '/blog/post/11-best-brunch-spots-around-tucson-eastside',
	},
	asset: {
		_id: '092454Y89H',
		type: 'image',
		thumbnail:
			'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	cats: [
		{
			id: 4,
			title: 'Food & Dining',
		},
		{
			id: 5,
			title: 'Lifestyle',
		},
	],
	publishDate: '2023-02-13T21:00:41.525Z',
	teaser: "I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	icon: 'hands-asl-interpreting',
	ctaLabel: 'Read More',
};

export const trail: DataType = {
	_id: '82498GH484',
	recid: 8,
	type: 'trail',
	title: 'Romero Pools',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	link: { url: '/trails/romero-pools/1' },
	asset: {
		_id: '82498GH485',
		type: 'image',
		altText: 'Romero Pools Tour',
		thumbnail:
			'https://images.unsplash.com/photo-1580802524170-eea4c13b6c5d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	difficulty: 'moderate',
	category: 'Hiking Trail',
	tags: [
		{
			id: 4,
			title: 'Hiking',
		},
		{
			id: 5,
			title: 'Dog Friendly',
		},
		{
			id: 6,
			title: 'Kid Friendly',
		},
		{
			id: 7,
			title: 'Waterfall',
		},
		{
			id: 8,
			title: 'Free',
		},
	],
	region: {
		id: 1,
		title: 'Oro Valley',
	},
	distance: '2.5 Miles',
	icon: 'camera-security',
};

export const offer: DataType = {
	_id: '835448N48FG8',
	recid: 9,
	type: 'offer',
	title: 'Kids Eat Free On Mondays',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	link: { url: '/coupon/kids-eat-free-on-mondays/1' },
	asset: {
		_id: '835448N48FG9',
		type: 'image',
		thumbnail:
			'https://images.unsplash.com/photo-1533777419517-3e4017e2e15a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=4140&q=80',
	},
	startDate: '2023-02-13T21:00:41.525Z',
	endDate: '2023-02-15T21:00:41.525Z',
	region: {
		id: 1,
		title: 'Oro Valley',
	},
	listings: [
		{
			id: 20,
			title: 'Applebees',
			url: '/listing/applebees',
		},
	],
	icon: 'water-arrow-down',
};

export const navItem: DataType = {
	_id: '58080H8F4CN8',
	recid: 10,
	type: 'navItem',
	title: 'Things To Do',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	link: { url: '/things-to-do' },
	asset: {
		_id: '58080H8F4CN9',
		type: 'image',
		thumbnail:
			'https://images.unsplash.com/photo-1470565931308-9bdbacb80c60?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2976&q=80',
	},
	icon: 'wand-magic-sparkles',
	ctaLabel: 'See more now!',
};

export const video: DataType = {
	_id: '5388VGH8CV',
	recid: 11,
	type: 'slide',
	title: 'Default Video Slide Title',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	subtitle: 'Food & Dining',
	link: {
		url: '/blog/posts/11-best-brunch-spots-around-tucson-eastside',
	},
	asset: {
		_id: '5388VGH8CW',
		type: 'video',
		videourl: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
		thumbnail:
			'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	credit: 'Atiba Jefferson',
	icon: 'router',
};

export const slide: DataType = {
	_id: '54893HV848',
	recid: 12,
	type: 'slide',
	title: 'Default Slide Title',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Eventually, you do plan to have dinosaurs on your dinosaur tour, right? Jaguar shark! So tell me - does it really exist? What do they got in there? King Kong? I gave it a cold? I gave it a virus. A computer virus.",
	credit: 'Atiba Jefferson',
	link: {
		url: '/blog/posts/11-best-brunch-spots-around-tucson-eastside',
	},
	asset: {
		_id: '54893HV849',
		type: 'image',
		altText: 'slide alt text',
		thumbnail:
			'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	icon: 'sprinkler',
	subtitle: 'Subtitle',
	ctaLabel: 'CTA Label',
};

export const mediaGallery: DataType = {
	_id: '4283498HGV4',
	recid: 13,
	type: 'mediagallery',
	title: 'Media Gallery Title',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	credit: 'Lamar Jackson',
	link: { url: '/media-gallery/album/1' },
	asset: {
		_id: '4283498HGV5',
		type: 'image',
		altText: 'Media Gallery Image taken by Lamar Jackson',
		thumbnail:
			'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	albumCount: 52,
	icon: 'face-grin',
};

export const mediaGalleryTall: DataType = {
	_id: '4283498HGV4T',
	recid: 20,
	type: 'mediagallery',
	title: 'Media Gallery Title 2',
	description:
		"I gave it a cold? I gave it a virus. A computer virus. Must go faster. Do you have any idea how long it takes those cups to decompose. Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should.",
	credit: 'Filip Kvasnak',
	link: { url: '/media-gallery/album/1' },
	asset: {
		_id: '4283498HGV5T',
		type: 'image',
		altText: 'Media Gallery Image taken by Filip Kvasnak',
		thumbnail:
			'https://images.unsplash.com/photo-1734545503371-9a45282044d8?q=80&w=1950&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
	},
	albumCount: 52,
	icon: 'face-grin',
};

// https://primary-rc.simpleviewcms.com/plugins/core/svapi/?service=weatherv2&endpoint=latlng&serviceArgs=%7B%22lat%22%3A32.2217%2C%22lng%22%3A-110.9264%2C%22unit%22%3A%22f%22%7D
export const weather: WeatherAPIResponse = {
	success: true,
	data: {
		_lat: 32.2217,
		_lng: -110.9264,
		current: {
			_code: 20600,
			icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
			date: '2024-04-26T00:00:00.000Z',
			day: 'Friday',
			condition: {
				name: 'clear',
				text: 'Sunny',
				icon: 'wi-day-sunny',
				yahoo: 32,
			},
			high: 81,
			low: 54,
			avg: 67,
			temp: 70,
		},
		forecast: [
			{
				_code: 20600,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
				date: '2024-04-26T00:00:00.000Z',
				day: 'Friday',
				condition: {
					name: 'clear',
					text: 'Sunny',
					icon: 'wi-day-sunny',
					yahoo: 32,
				},
				high: 81,
				low: 54,
				avg: 67,
				temp: 70,
			},
			{
				_code: 60213,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/precip_sprinkles.png',
				date: '2024-04-27T00:00:00.000Z',
				day: 'Saturday',
				condition: {
					name: 'rain',
					text: 'Rain',
					icon: 'wi-rain',
					yahoo: 40,
				},
				high: 74,
				low: 53,
				avg: 64,
				temp: 64,
			},
			{
				_code: 20600,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
				date: '2024-04-28T00:00:00.000Z',
				day: 'Sunday',
				condition: {
					name: 'clear',
					text: 'Sunny',
					icon: 'wi-day-sunny',
					yahoo: 32,
				},
				high: 80,
				low: 53,
				avg: 68,
				temp: 68,
			},
			{
				_code: 20600,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
				date: '2024-04-29T00:00:00.000Z',
				day: 'Monday',
				condition: {
					name: 'clear',
					text: 'Sunny',
					icon: 'wi-day-sunny',
					yahoo: 32,
				},
				high: 89,
				low: 55,
				avg: 73,
				temp: 73,
			},
			{
				_code: 20600,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
				date: '2024-04-30T00:00:00.000Z',
				day: 'Tuesday',
				condition: {
					name: 'clear',
					text: 'Sunny',
					icon: 'wi-day-sunny',
					yahoo: 32,
				},
				high: 92,
				low: 59,
				avg: 77,
				temp: 77,
			},
			{
				_code: 20600,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
				date: '2024-05-01T00:00:00.000Z',
				day: 'Wednesday',
				condition: {
					name: 'clear',
					text: 'Sunny',
					icon: 'wi-day-sunny',
					yahoo: 32,
				},
				high: 91,
				low: 60,
				avg: 76,
				temp: 76,
			},
			{
				_code: 20600,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
				date: '2024-05-02T00:00:00.000Z',
				day: 'Thursday',
				condition: {
					name: 'clear',
					text: 'Sunny',
					icon: 'wi-day-sunny',
					yahoo: 32,
				},
				high: 91,
				low: 60,
				avg: 76,
				temp: 76,
			},
			{
				_code: 20600,
				icon: 'http://icons.clearapis.com/en-us/style1/v1/128/cover_mostlyclearday.png',
				date: '2024-05-03T00:00:00.000Z',
				day: 'Friday',
				condition: {
					name: 'clear',
					text: 'Sunny',
					icon: 'wi-day-sunny',
					yahoo: 32,
				},
				high: 92,
				low: 61,
				avg: 77,
				temp: 77,
			},
		],
	},
};

export const socialMedia: SocialMediaLinkType[] = [
	{
		social_network: 'facebook',
		id: 'facebook-test-123',
		link: {
			url: 'https://www.facebook.com/',
			target: '_blank',
		},
		icon: {
			name: 'facebook-f',
			appearance: 'brands',
		},
	},
	{
		social_network: 'twitter-x',
		id: 'x-test-123',
		link: {
			url: 'https://www.x.com/',
			target: '_blank',
		},
		icon: {
			name: 'x-twitter',
			appearance: 'brands',
		},
	},
	{
		social_network: 'youtube',
		id: 'youtube-test-123',
		link: {
			url: 'https://www.youtube.com/',
			target: '_blank',
		},
		icon: {
			name: 'youtube',
			appearance: 'brands',
		},
	},
	{
		social_network: 'instagram',
		id: 'instagram-test-123',
		link: {
			url: 'https://www.instagram.com/',
			target: '_blank',
		},
		icon: {
			name: 'instagram',
			appearance: 'brands',
		},
	},
	{
		social_network: 'tiktok',
		id: 'tiktok-test-123',
		link: {
			url: 'https://www.tiktok.com/',
			target: '_blank',
		},
		icon: {
			name: 'tiktok',
			appearance: 'brands',
		},
	},
	{
		social_network: 'snapchat',
		id: 'snapchat-test-123',
		link: {
			url: 'https://www.snapchat.com/',
			target: '_blank',
		},
		icon: {
			name: 'snapchat',
			appearance: 'brands',
		},
	},
];
