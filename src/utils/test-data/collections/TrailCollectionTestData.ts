import { TrailCollectionType } from '../../../types/collections/TrailCollectionType';

const trailCollectionTestData: TrailCollectionType[] = [
  {
    _id: "65d5118ebc9b3906dba1eee9",
    title: "sample trail",
    asset_id: {
        id: "65a5b4cc966b1717c6c9894d",
        modelName: "plugins_assets_images"
    },
    kml_id: {
        id: "65d5150abc9b3906dba1ef8e",
        modelName: "plugins_assets_documents"
    },
    description_raw: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    link_raw: {
        id: "https://google.com",
        type: "plugins_nav_external_link"
    },
    link_caption: "learn more",
    category_id: "6259d2cfe1ebb037e1b607f5",
    features_ids: ["6142805aeec59a6067636896"],
    difficulty: "Easy",
    distance: "2.5",
    duration: "1",
    ascent: "100",
    descent: "20",
    geolocation: {
        type: "Point",
        coordinates: [-110.87396872014719, 32.259356041552806]
    },
    created: "2024-02-20T20:50:57.611Z",
    content_owner: "default",
    _updated: "2024-02-20T21:09:38.249Z",
    asset: {
        _id: "65a5b4cc966b1717c6c9894d",
        original_public_id: "clients/base/20220818_102706_17b3781f-9078-4ff2-b2d2-042e5f63760f",
        title: "Sleeping Cat",
        resource_raw: {
            url: "http://res.cloudinary.com/simpleview/image/upload/v1705358523/clients/base/20220818_102706_17b3781f-9078-4ff2-b2d2-042e5f63760f.jpg",
            secure_url: "https://res.cloudinary.com/simpleview/image/upload/v1705358523/clients/base/20220818_102706_17b3781f-9078-4ff2-b2d2-042e5f63760f.jpg",
            width: 3024,
            height: 4032
        },
        content_owner: "default",
        custom_show_credits: false,
        title_sort: "sleeping cat",
        updated: "2024-01-15T22:42:20.220Z",
        private: false,
        deleted: false,
        created: "2024-01-15T22:42:20.221Z",
        id: "65a5b4cc966b1717c6c9894d",
        type: "image",
        resource: {
            raw: {}
        },
        inAssetRequest: false,
        alt_text: "Sleeping Cat",
        expired: false
    },
    kml: {
        _id: "65d5150abc9b3906dba1ef8e",
        title: "sb-test",
        resource_raw: {
            asset_id: "bf059beb0bfe785f23650bcec15535a2",
            public_id: "clients/base/sb_test_2e4d8d18-af9b-438b-91e7-92c58485516b.kmz",
            version: 1708463355,
            version_id: "692754a12d4ddd6b4131b72eedf44856",
            signature: "1d5e8dc165a31dde799ec9c5a4150a4bdfb19fcf",
            resource_type: "raw",
            created_at: "2024-02-20T21:09:15.000Z",
            bytes: 2279,
            type: "upload",
            etag: "9e500717d5dee1000624caf34eb87681",
            placeholder: false,
            url: "http://res.cloudinary.com/simpleview/raw/upload/v1708463355/clients/base/sb_test_2e4d8d18-af9b-438b-91e7-92c58485516b.kmz",
            secure_url: "https://res.cloudinary.com/simpleview/raw/upload/v1708463355/clients/base/sb_test_2e4d8d18-af9b-438b-91e7-92c58485516b.kmz",
            folder: "clients/base",
            access_mode: "public",
            original_filename: "file",
            api_key: "756897581616859"
        },
        content_owner: "default",
        title_sort: "sb-test",
        updated: "2024-02-20T21:09:30.913Z",
        private: false,
        deleted: false,
        created: "2024-02-20T21:09:30.914Z",
        id: "65d5150abc9b3906dba1ef8e",
        type: "document",
        resource: {
            raw: {
                resource_type: "raw",
                public_id: "clients/base/sb_test_2e4d8d18-af9b-438b-91e7-92c58485516b.kmz"
            }
        },
        inAssetRequest: false,
        alt_text: "sb-test",
        expired: false
    },
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    link: {
        id: "https://google.com",
        url: "https://google.com",
        valid: true,
        type: "plugins_nav_external_link",
        typeLabel: "Custom Link",
        target: "_blank",
        uniqueId: "plugins_nav_external_link_https://google.com"
    },
    category: {
        _id: "6259d2cfe1ebb037e1b607f5",
        tag: "Walking Trail",
        group_id: "trails-category",
        sort_tag: "walking trail",
        updated: "2022-04-15T20:17:19.829Z",
        created: "2022-04-15T20:17:19.829Z",
        id: "6259d2cfe1ebb037e1b607f5"
    },
    features: [{
        _id: "6142805aeec59a6067636896",
        tag: "No dogs",
        group_id: "trails-features",
        sort_tag: "no dogs",
        updated: "2021-09-15T23:23:06.344Z",
        created: "2021-09-15T23:23:06.344Z",
        id: "6142805aeec59a6067636896"
    }],
    id: "65d5118ebc9b3906dba1eee9",
    detailUrl: "/trail/sample-trail/65d5118ebc9b3906dba1eee9/",
    genericUrl: "/trail/sample-trail/65d5118ebc9b3906dba1eee9/",
    absoluteDetailUrl: "https://primary-starter.local.simpleviewcms.com:443/trail/sample-trail/65d5118ebc9b3906dba1eee9/",
    absolute_primary_url: "https://primary-starter.local.simpleviewcms.com:443/trail/sample-trail/65d5118ebc9b3906dba1eee9/",
    _solr_ids: ["65d5118ebc9b3906dba1eee9_en-us"]
  },
  {
    _id: "6425d0448f257f4994a2a3f5",
    title: "Wasson Peak via Sendero Esperanza Trail",
    asset_id: {
        id: "6425caac8f257f4994a2a3ca",
        modelName: "plugins_assets_images"
    },
    kml_id: {
        id: "6425cec38f257f4994a2a3f2",
        modelName: "plugins_assets_documents"
    },
    description_raw: "This route to ascend Wasson Peak begins at the Sendero Esperanza trailhead within Saguaro National Park. Because the trailhead lies within the National Park, a vehicle fee must be paid. This is the shortest route to ascend the peak, with a round-trip distance of 5 miles and an ascend of 1040 feet. For a longer hike, one can begin at the Hugh Norris\u0026nbsp;trailhead on Picture Rocks Road. This increases the total distance to 12.7 miles round-trip with a 2155 foot elevation gain.\u003c/p\u003e\r\n\r\n\u003cp\u003eAs with all trails within Saguaro National Park West, there is very limited shade on the trail and intense sun exposure. During much of the year, excessive heat is a serious danger. Carry an abundance of water and avoid hiking during the heat of the day during the late spring, summer, and early fall.",
    category_id: "6142806eeec59a6067636899",
    features_ids: ["614280c7eec59a60676368ac", "61428034eec59a6067636884", "6142809ceec59a606763689d", "6142805aeec59a6067636896", "61428048eec59a6067636890", "6142804feec59a6067636893", "61428037eec59a6067636887"],
    difficulty: "Moderate",
    distance: "5",
    duration: "2",
    ascent: "1040",
    start_date: "2023-11-01T07:00:00.000Z",
    end_date: "2024-03-31T07:00:00.000Z",
    geolocation: {
        type: "Point",
        coordinates: [-111.1670981, 32.2846228]
    },
    created: "2023-03-30T18:01:57.547Z",
    core_cms_tags_ids: ["5ea0a6e75c34192cb9e776d7", "613a7876cc306c43f8254aa5", "63b7247d3e141a68f06096bc"],
    content_owner: "default",
    _updated: "2023-03-30T18:09:08.245Z",
    asset: {
        _id: "6425caac8f257f4994a2a3ca",
        original_public_id: "clients/base/20201127_140247_7f451907-1ed3-4842-ac03-e8852a1f1366",
        title: "Wasson Peak Summit",
        resource_raw: {
            url: "http://res.cloudinary.com/simpleview/image/upload/v1680198304/clients/base/20201127_140247_7f451907-1ed3-4842-ac03-e8852a1f1366.jpg",
            secure_url: "https://res.cloudinary.com/simpleview/image/upload/v1680198304/clients/base/20201127_140247_7f451907-1ed3-4842-ac03-e8852a1f1366.jpg",
            width: 12448,
            height: 3456
        },
        tags_ids: ["5ea0a6e75c34192cb9e776d7", "613a7876cc306c43f8254aa5", "63b7247d3e141a68f06096bc"],
        credits: "Andrea Carmichael",
        loc: {
            type: "Point",
            coordinates: [-111.14709, 32.273254]
        },
        content_owner: "default",
        custom_show_credits: true,
        title_sort: "wasson peak summit",
        updated: "2023-03-30T17:45:16.853Z",
        private: false,
        deleted: false,
        created: "2023-03-30T17:45:16.853Z",
        id: "6425caac8f257f4994a2a3ca",
        type: "image",
        resource: {
            raw: {}
        },
        inAssetRequest: false,
        alt_text: "Wasson Peak Summit",
        expired: false
    },
    kml: {
        _id: "6425cec38f257f4994a2a3f2",
        title: "Wasson Peak via Sendero Esperanza",
        resource_raw: {
            asset_id: "92bd2fb9120acfeb7ddedf89c65ef851",
            public_id: "clients/base/Wasson_Peak_via_Sendero_Esperanza_c570c7fd-60ab-4f76-b80e-dfc38eb9dde7.kmz",
            version: 1680199340,
            version_id: "1453e4118d163d7c6e9fa60a1915bd72",
            signature: "88f3fc60a9b64911c43f89bd5ab54c25671a4aa9",
            resource_type: "raw",
            created_at: "2023-03-30T18:02:20.000Z",
            bytes: 5101,
            type: "upload",
            etag: "c475d6d811d612dfcccb54fb95bd7465",
            placeholder: false,
            url: "http://res.cloudinary.com/simpleview/raw/upload/v1680199340/clients/base/Wasson_Peak_via_Sendero_Esperanza_c570c7fd-60ab-4f76-b80e-dfc38eb9dde7.kmz",
            secure_url: "https://res.cloudinary.com/simpleview/raw/upload/v1680199340/clients/base/Wasson_Peak_via_Sendero_Esperanza_c570c7fd-60ab-4f76-b80e-dfc38eb9dde7.kmz",
            folder: "clients/base",
            access_mode: "public",
            original_filename: "file",
            api_key: "756897581616859"
        },
        categories_ids: ["6229481033debb0288655ad5"],
        tags_ids: ["5ea0a6e75c34192cb9e776d7", "613a7876cc306c43f8254aa5", "63b7247d3e141a68f06096bc"],
        content_owner: "default",
        title_sort: "wasson peak via sendero esperanza",
        updated: "2023-03-30T18:02:43.335Z",
        private: false,
        deleted: false,
        created: "2023-03-30T18:02:43.335Z",
        id: "6425cec38f257f4994a2a3f2",
        type: "document",
        resource: {
            raw: {
                resource_type: "raw",
                public_id: "clients/base/Wasson_Peak_via_Sendero_Esperanza_c570c7fd-60ab-4f76-b80e-dfc38eb9dde7.kmz"
            }
        },
        inAssetRequest: false,
        alt_text: "Wasson Peak via Sendero Esperanza",
        expired: false
    },
    description: "This route to ascend Wasson Peak begins at the Sendero Esperanza trailhead within Saguaro National Park. Because the trailhead lies within the National Park, a vehicle fee must be paid. This is the shortest route to ascend the peak, with a round-trip distance of 5 miles and an ascend of 1040 feet. For a longer hike, one can begin at the Hugh Norris\u0026nbsp;trailhead on Picture Rocks Road. This increases the total distance to 12.7 miles round-trip with a 2155 foot elevation gain.\u003c/p\u003e\r\n\r\n\u003cp\u003eAs with all trails within Saguaro National Park West, there is very limited shade on the trail and intense sun exposure. During much of the year, excessive heat is a serious danger. Carry an abundance of water and avoid hiking during the heat of the day during the late spring, summer, and early fall.\u003c/p\u003e",
    category: {
        _id: "6142806eeec59a6067636899",
        tag: "Out Back",
        group_id: "trails-category",
        sort_tag: "out back",
        updated: "2021-09-15T23:23:26.882Z",
        created: "2021-09-15T23:23:26.882Z",
        id: "6142806eeec59a6067636899"
    },
    features: [{
        _id: "614280c7eec59a60676368ac",
        tag: "Fee",
        group_id: "trails-features",
        sort_tag: "fee",
        updated: "2021-09-15T23:24:55.181Z",
        created: "2021-09-15T23:24:55.182Z",
        id: "614280c7eec59a60676368ac"
    }, {
        _id: "61428034eec59a6067636884",
        tag: "Hiking",
        group_id: "trails-features",
        sort_tag: "hiking",
        updated: "2021-09-15T23:22:28.125Z",
        created: "2021-09-15T23:22:28.125Z",
        id: "61428034eec59a6067636884"
    }, {
        _id: "6142809ceec59a606763689d",
        tag: "Horseback riding",
        group_id: "trails-features",
        sort_tag: "horseback riding",
        updated: "2021-09-15T23:24:12.780Z",
        created: "2021-09-15T23:24:12.781Z",
        id: "6142809ceec59a606763689d"
    }, {
        _id: "6142805aeec59a6067636896",
        tag: "No dogs",
        group_id: "trails-features",
        sort_tag: "no dogs",
        updated: "2021-09-15T23:23:06.344Z",
        created: "2021-09-15T23:23:06.344Z",
        id: "6142805aeec59a6067636896"
    }, {
        _id: "61428048eec59a6067636890",
        tag: "Rocky",
        group_id: "trails-features",
        sort_tag: "rocky",
        updated: "2021-09-15T23:22:48.275Z",
        created: "2021-09-15T23:22:48.275Z",
        id: "61428048eec59a6067636890"
    }, {
        _id: "6142804feec59a6067636893",
        tag: "No shade",
        group_id: "trails-features",
        created: "2021-09-15T23:22:55.259Z",
        sort_tag: "no shade",
        updated: "2021-09-15T23:25:18.285Z",
        id: "6142804feec59a6067636893"
    }, {
        _id: "61428037eec59a6067636887",
        tag: "Views",
        group_id: "trails-features",
        sort_tag: "views",
        updated: "2021-09-15T23:22:31.140Z",
        created: "2021-09-15T23:22:31.140Z",
        id: "61428037eec59a6067636887"
    }],
    id: "6425d0448f257f4994a2a3f5",
    detailUrl: "/trail/wasson-peak-via-sendero-esperanza-trail/6425d0448f257f4994a2a3f5/",
    genericUrl: "/trail/wasson-peak-via-sendero-esperanza-trail/6425d0448f257f4994a2a3f5/",
    absoluteDetailUrl: "https://primary-starter.local.simpleviewcms.com:443/trail/wasson-peak-via-sendero-esperanza-trail/6425d0448f257f4994a2a3f5/",
    absolute_primary_url: "https://primary-starter.local.simpleviewcms.com:443/trail/wasson-peak-via-sendero-esperanza-trail/6425d0448f257f4994a2a3f5/",
    _solr_ids: ["6425d0448f257f4994a2a3f5_en-us"]
  },
];

export default trailCollectionTestData;