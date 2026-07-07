const restaurantCollectionTestData = [
    {
        _id: '66abedac101dde8ca9a45198',
        recid: 937,
        title: 'La Copa Inns Airport',
        primary_category: {
            primary: true,
            subcatid: 26,
            subcatname: 'Asian',
            catname: 'Dining',
            catid: 22, // changed this to match listingsCategoryMapping in ListingTestData.ts
        },
        region: {
            id: 30,
            title: 'Airport',
        },
        city: 'Tucson',
        acctid: 19714,
        link: {
            url: '/listing/la-copa-inns-airport/937/',
        },
        description: 'JAMES Hotel, a creation of hospitality visionaries Stephen Hanson and Danny Errico, is a dynamic urban resort fusing modern American',
        address: '6971 S. Apron Dr.',
        phone: '520-798-3697',
        asset: {
            type: 'image',
            resource: {
                raw: {
                    resource_type: 'image',
                    format: 'jpg',
                    public_id: 'listings_default_tppucp',
                },
            },
        },
    },
    {
        _id: '66abedac101dde8ca9a4519a',
        recid: 987,
        title: 'Coral by Hilton W.',
        primary_category: {
            primary: true,
            subcatid: 30,
            subcatname: 'Bakeries \u0026 Delis',
            catname: 'Dining',
            catid: 22, // changed this to match listingsCategoryMapping in ListingTestData.ts
        },
        city: 'Tucson',
        acctid: 987,
        link: {
            url: '/listing/coral-by-hilton-w/987/',
        },
        description: 'InnSuites Scottsdale Hotels and Suites is nestled in the heart of fashionable Scottsdale overlooking El Dorado Park with a recreation area adjacent to the Coronado and Continental Golf Courses. We offer "Your Suite Choice" of studio and two-room suites along with kitchenette suites. InnSuites also specializes in serving small meetings and seminars. Guests are treated to a complimentary breakfast buffet and social hour in the evenings.',
        address: '1202 N. Main Avenue',
        phone: '520-190-2685',
        asset: {
            type: 'image',
            resource: {
                raw: {
                    resource_type: 'image',
                    format: 'jpg',
                    public_id: 'listings_default_tppucp',
                },
            },
        },
    },
    {
        _id: '66abedac101dde8ca9a451a9',
        recid: 41748,
        title: 'The BLT Bistro',
        primary_category: {
            primary: true,
            subcatid: 19,
            subcatname: 'American',
            catname: 'Dining',
            catid: 22, // changed this to match listingsCategoryMapping in ListingTestData.ts
        },
        region: {
            id: 1,
            title: 'Downtown District',
        },
        amenities: [
            {
                tabshortname: 'diningandentertainment',
                amenitytabid: 4,
                value: 'true',
                label: 'Full Bar',
                shortname: 'bar',
                amenitygroupid: 24,
                digits: 0,
                fieldid: 88,
                typeid: 11,
                type: 'Yes/No',
                value_raw: true,
                value_string: 'Yes',
                uniquename: 'diningandentertainment_bar',
            },
        ],
        city: 'Tucson',
        acctid: 123687,
        link: {
            url: '/listing/the-blt-bistro/41748/',
        },
        description: 'Located in the heart of midtown, BLT Steak is our interpretation of the classic steakhouse, coupled with signature style and all-around finesse. Enhanced by the richness of Macassar Ebony tables and matching suede booths, BLT Steak combines a bistro ambiance with steakhouse fare. Certified Black Angus or USDA Prime steak are dressed with a selection of sauces, ranging from Bearnaise to Horseradish, and are paired with decadent sides such as Parmesan flavored Gnocchi and oversized Onion Rings. Add BLT Steak’s sumptuous selection of fresh seafood, signature salads and blackboard specials and it sets the standard for today’s modern steakhouse.',
        address: '12450 N. Rancho Vistoso Blvd., Ste. 120',
        asset: {
            type: 'image',
            resource: {
                raw: {
                    resource_type: 'image',
                    format: 'jpg',
                    public_id: 'listings_default_tppucp',
                },
            },
        },
    },
    {
        _id: '66abedac101dde8ca9a451aa',
        recid: 41749,
        title: 'Acacia at St. Philips',
        primary_category: {
            primary: true,
            subcatid: 1893,
            subcatname: 'Fine Dining',
            catname: 'Dining',
            catid: 22, // changed this to match listingsCategoryMapping in ListingTestData.ts
        },
        amenities: [
            {
                tabshortname: 'diningandentertainment',
                amenitytabid: 4,
                value: 'true',
                label: 'Full Bar',
                shortname: 'bar',
                amenitygroupid: 24,
                digits: 0,
                fieldid: 88,
                typeid: 11,
                type: 'Yes/No',
                value_raw: true,
                value_string: 'Yes',
                uniquename: 'diningandentertainment_bar',
            },
        ],
        city: 'Tucson',
        acctid: 123597,
        link: {
            url: '/listing/acacia-at-st-philips/41749/',
        },
        description: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tatio',
        address: '6875 E Sunrise Dr, Ste 101',
        phone: '5.55556e+009',
        asset: {
            type: 'image',
            resource: {
                raw: {
                    resource_type: 'image',
                    format: 'jpg',
                    public_id: 'listings_default_tppucp',
                },
            },
        },
    },
    {
        _id: '66abedac101dde8ca9a451ab',
        recid: 41750,
        title: 'Magpies Gourmet Pizza, Inc.',
        primary_category: {
            primary: true,
            subcatid: 74,
            subcatname: 'Italian',
            catname: 'Dining',
            catid: 22, // changed this to match listingsCategoryMapping in ListingTestData.ts
        },
        city: 'Tucson',
        acctid: 123577,
        link: {
            url: '/listing/magpies-gourmet-pizza-inc/41750/',
        },
        description: 'Great Pizza!',
        address: '4280 E. Hawser St.',
        phone: '5.55556e+009',
        asset: {
            type: 'image',
            resource: {
                raw: {
                    resource_type: 'image',
                    format: 'jpg',
                    public_id: 'listings_default_tppucp',
                },
            },
        },
    },
];
export default restaurantCollectionTestData;
