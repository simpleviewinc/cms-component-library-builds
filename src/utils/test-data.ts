import {
	DataType,
	CategoryMap,
	SocialMediaLinkType,
	NavTreeType,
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
	recid: 1,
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
	recid: 1,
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
	recid: 2,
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
	recid: 3,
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
	recid: 4,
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
	recid: 1,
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
	recid: 1,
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
	recid: 1,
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
	recid: 1,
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
	recid: 1,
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
	recid: 1,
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
	recid: 1,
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
		thumbnail:
			'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
	},
	icon: 'sprinkler',
	subtitle: 'Subtitle',
	ctaLabel: 'CTA Label',
};

export const mediaGallery: DataType = {
	_id: '4283498HGV4',
	recid: 1,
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

export const rawNavData = {
	docs: [
		{
			title: 'Mexican',
			new_window: true,
			id: '5ea75ffe5c34192cb9e7788c',
			href: '/restaurants/mexican/',
			folderHref: '/restaurants/mexican/',
			parent_id: '5e74f9e777eca40125f63a9e',
			sortorder: 0,
		},
		{
			title: 'Pizza',
			new_window: false,
			id: '5ea760105c34192cb9e778af',
			href: '/restaurants/italian/pizza/',
			folderHref: '/restaurants/italian/pizza/',
			parent_id: '5ea760095c34192cb9e7789e',
			sortorder: 0,
		},
		{
			title: 'another level',
			new_window: false,
			id: '60f88c5325f8eb4f5426a7da',
			href: '/restaurants/italian/pizza/another-level/',
			folderHref: '/restaurants/italian/pizza/another-level/',
			parent_id: '5ea760105c34192cb9e778af',
			sortorder: 0,
		},
		{
			title: 'Pasta',
			new_window: false,
			id: '5ea760185c34192cb9e778c0',
			href: '/restaurants/italian/pasta/',
			folderHref: '/restaurants/italian/pasta/',
			parent_id: '5ea760095c34192cb9e7789e',
			sortorder: 1,
		},
		{
			title: 'Italian',
			new_window: false,
			id: '5ea760095c34192cb9e7789e',
			href: '/restaurants/italian/',
			folderHref: '/restaurants/italian/',
			parent_id: '5e74f9e777eca40125f63a9e',
			sortorder: 2,
		},
		{
			title: 'Cannoli',
			new_window: false,
			id: '6385205eae522670d7a328cb',
			href: '/restaurants/italian/cannoli/',
			folderHref: '/restaurants/italian/cannoli/',
			parent_id: '5ea760095c34192cb9e7789e',
			sortorder: 2,
		},
		{
			title: 'Nightlife',
			new_window: false,
			id: '61007bea39620237f52938b4',
			href: '/restaurants/nightlife/',
			folderHref: '/restaurants/nightlife/',
			parent_id: '5e74f9e777eca40125f63a9e',
			sortorder: 3,
		},
		{
			title: 'Gelato',
			new_window: false,
			id: '63852087ae522670d7a328f4',
			href: '/restaurants/italian/gelato/',
			folderHref: '/restaurants/italian/gelato/',
			parent_id: '5ea760095c34192cb9e7789e',
			sortorder: 3,
		},
		{
			title: 'Restaurants',
			new_window: false,
			id: '5e74f9e777eca40125f63a9e',
			href: '/restaurants/',
			folderHref: '/restaurants/',
			sortorder: 4,
		},
	],
};

export const navTree: NavTreeType[] = [
	{
		data: {
			title: 'Accommodations',
			new_window: false,
			id: '5e74f9c577eca40125f63a9b',
			href: '/accommodations/',
			folderHref: '/accommodations/',
			sortorder: 1,
		},
		shownChildren: [
			{
				data: {
					title: 'Hotels',
					new_window: false,
					id: '608a2b5412c82e7bde51a641',
					href: '/accommodations/nav-item-1/',
					folderHref: '/accommodations/nav-item-1/',
					parent_id: '5e74f9c577eca40125f63a9b',
					sortorder: 0,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/accommodations/nav-item-1/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'Quirky Accommodation',
					new_window: false,
					id: '626ba1a1383d020c330df50f',
					href: '/accommodations/quirky-accommodation/',
					folderHref: '/accommodations/quirky-accommodation/',
					parent_id: '5e74f9c577eca40125f63a9b',
					sortorder: 1,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/accommodations/quirky-accommodation/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'BnBs',
					new_window: false,
					id: '608a2b5c12c82e7bde51a65a',
					href: '/accommodations/nav-item-2/',
					folderHref: '/accommodations/nav-item-2/',
					parent_id: '5e74f9c577eca40125f63a9b',
					sortorder: 2,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/accommodations/nav-item-2/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'Campgrounds',
					new_window: false,
					id: '608a2b6412c82e7bde51a674',
					href: '/accommodations/nav-item-3/',
					folderHref: '/accommodations/nav-item-3/',
					parent_id: '5e74f9c577eca40125f63a9b',
					sortorder: 3,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/accommodations/nav-item-3/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
		],
		isLazyLoaded: true,
		href: '/accommodations/',
		target: '_self',
		section: 'main',
		depth: 1,
	},
	{
		data: {
			title: 'Events',
			new_window: false,
			id: '5e74f9fe77eca40125f63ab1',
			href: '/events/',
			folderHref: '/events/',
			sortorder: 2,
		},
		shownChildren: [
			{
				data: {
					title: 'Submit an Event',
					new_window: false,
					id: '6491bd771a03355e4de13795',
					href: '/events/submit-event/',
					folderHref: '/events/submit-event/',
					parent_id: '5e74f9fe77eca40125f63ab1',
					sortorder: 2,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/events/submit-event/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
		],
		isLazyLoaded: true,
		href: '/events/',
		target: '_self',
		section: 'main',
		depth: 1,
	},
	{
		data: {
			title: 'Things to Do',
			new_window: false,
			id: '6112ca9dc55e925ce10b5a96',
			href: '/things-to-do/',
			folderHref: '/things-to-do/',
			sortorder: 3,
		},
		shownChildren: [
			{
				data: {
					title: 'Family Friendly',
					new_window: false,
					id: '635b090281eba7489212211b',
					href: '/things-to-do/family-friendly/',
					folderHref: '/things-to-do/family-friendly/',
					parent_id: '6112ca9dc55e925ce10b5a96',
					sortorder: 0,
				},
				shownChildren: [
					{
						data: {
							title: 'Grandchild',
							new_window: false,
							id: '639cdbf87da1260422699bfa',
							href: '/things-to-do/family-friendly/grandchild/',
							folderHref:
								'/things-to-do/family-friendly/grandchild/',
							parent_id: '635b090281eba7489212211b',
							sortorder: 0,
						},
						shownChildren: [],
						isLazyLoaded: true,
						href: '/things-to-do/family-friendly/grandchild/',
						target: '_self',
						section: 'main',
						depth: 3,
					},
				],
				isLazyLoaded: true,
				href: '/things-to-do/family-friendly/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'Tours',
					new_window: false,
					id: '635b090b81eba7489212213a',
					href: '/things-to-do/tours/',
					folderHref: '/things-to-do/tours/',
					parent_id: '6112ca9dc55e925ce10b5a96',
					sortorder: 1,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/things-to-do/tours/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'Adam test',
					new_window: false,
					id: '63f4b12bf70ece0aaac22229',
					href: '/things-to-do/adam-test/',
					folderHref: '/things-to-do/adam-test/',
					parent_id: '6112ca9dc55e925ce10b5a96',
					sortorder: 3,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/things-to-do/adam-test/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
		],
		isLazyLoaded: true,
		href: '/things-to-do/',
		target: '_self',
		section: 'main',
		depth: 1,
	},
	{
		data: {
			title: 'Restaurants',
			new_window: false,
			id: '5e74f9e777eca40125f63a9e',
			href: '/restaurants/',
			folderHref: '/restaurants/',
			sortorder: 4,
		},
		shownChildren: [
			{
				data: {
					title: 'Mexican',
					new_window: true,
					id: '5ea75ffe5c34192cb9e7788c',
					href: '/restaurants/mexican/',
					folderHref: '/restaurants/mexican/',
					parent_id: '5e74f9e777eca40125f63a9e',
					sortorder: 0,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/restaurants/mexican/',
				target: '_blank',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'Italian',
					new_window: false,
					id: '5ea760095c34192cb9e7789e',
					href: '/restaurants/italian/',
					folderHref: '/restaurants/italian/',
					parent_id: '5e74f9e777eca40125f63a9e',
					sortorder: 2,
				},
				shownChildren: [
					{
						data: {
							title: 'Pizza',
							new_window: false,
							id: '5ea760105c34192cb9e778af',
							href: '/restaurants/italian/pizza/',
							folderHref: '/restaurants/italian/pizza/',
							parent_id: '5ea760095c34192cb9e7789e',
							sortorder: 0,
						},
						shownChildren: [
							{
								data: {
									title: 'another level',
									new_window: false,
									id: '60f88c5325f8eb4f5426a7da',
									href: '/restaurants/italian/pizza/another-level/',
									folderHref:
										'/restaurants/italian/pizza/another-level/',
									parent_id:
										'5ea760105c34192cb9e778af',
									sortorder: 0,
								},
								shownChildren: [],
								isLazyLoaded: true,
								href: '/restaurants/italian/pizza/another-level/',
								target: '_self',
								section: 'main',
								depth: 4,
							},
						],
						isLazyLoaded: true,
						href: '/restaurants/italian/pizza/',
						target: '_self',
						section: 'main',
						depth: 3,
					},
					{
						data: {
							title: 'Pasta',
							new_window: false,
							id: '5ea760185c34192cb9e778c0',
							href: '/restaurants/italian/pasta/',
							folderHref: '/restaurants/italian/pasta/',
							parent_id: '5ea760095c34192cb9e7789e',
							sortorder: 1,
						},
						shownChildren: [],
						isLazyLoaded: true,
						href: '/restaurants/italian/pasta/',
						target: '_self',
						section: 'main',
						depth: 3,
					},
					{
						data: {
							title: 'Cannoli',
							new_window: false,
							id: '6385205eae522670d7a328cb',
							href: '/restaurants/italian/cannoli/',
							folderHref: '/restaurants/italian/cannoli/',
							parent_id: '5ea760095c34192cb9e7789e',
							sortorder: 2,
						},
						shownChildren: [],
						isLazyLoaded: true,
						href: '/restaurants/italian/cannoli/',
						target: '_self',
						section: 'main',
						depth: 3,
					},
					{
						data: {
							title: 'Gelato',
							new_window: false,
							id: '63852087ae522670d7a328f4',
							href: '/restaurants/italian/gelato/',
							folderHref: '/restaurants/italian/gelato/',
							parent_id: '5ea760095c34192cb9e7789e',
							sortorder: 3,
						},
						shownChildren: [],
						isLazyLoaded: true,
						href: '/restaurants/italian/gelato/',
						target: '_self',
						section: 'main',
						depth: 3,
					},
				],
				isLazyLoaded: true,
				href: '/restaurants/italian/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'Nightlife',
					new_window: false,
					id: '61007bea39620237f52938b4',
					href: '/restaurants/nightlife/',
					folderHref: '/restaurants/nightlife/',
					parent_id: '5e74f9e777eca40125f63a9e',
					sortorder: 3,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/restaurants/nightlife/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
		],
		isLazyLoaded: true,
		href: '/restaurants/',
		target: '_self',
		section: 'main',
		depth: 1,
	},
	{
		data: {
			title: 'About',
			new_window: false,
			id: '5f04c53309fa9172a475c967',
			href: '/about/',
			folderHref: '/about/',
			sortorder: 6,
		},
		shownChildren: [
			{
				data: {
					title: 'E-Newsletter Signup',
					new_window: false,
					id: '5f04c54f09fa9172a475c978',
					href: '/about/e-newsletter/',
					folderHref: '/about/e-newsletter/',
					parent_id: '5f04c53309fa9172a475c967',
					sortorder: 0,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: '/about/e-newsletter/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
			{
				data: {
					title: 'SV Test Page',
					new_window: false,
					id: '6529f2151ec20c63337d9743',
					href: 'https://primary-base.local.simpleviewcms.com:443/svtest/',
					folderHref: '/about/sv-test-page/',
					parent_id: '5f04c53309fa9172a475c967',
					sortorder: 1,
				},
				shownChildren: [],
				isLazyLoaded: true,
				href: 'https://primary-base.local.simpleviewcms.com:443/svtest/',
				target: '_self',
				section: 'main',
				depth: 2,
			},
		],
		isLazyLoaded: true,
		href: '/about/',
		target: '_self',
		section: 'main',
		depth: 1,
	},
];
