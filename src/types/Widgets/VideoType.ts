import WidgetImageType from './ImageType';

export type WidgetVideoType = {
	_id: string;
	image_id?: string;
	videotype?: string;
	videoid?: string;
	title: string;
	content_owner?: string;
	title_sort: string;
	updated?: string;
	private?: boolean;
	deleted?: boolean;
	created?: string;
	image: WidgetImageType;
	resource_raw: WidgetImageType['resource_raw'];
	id: string;
	type: 'image' | 'video';
	resource?: WidgetImageType['resource'];
	inAssetRequest?: boolean;
	alt_text?: string;
	expired?: boolean;
};

export default WidgetVideoType;
