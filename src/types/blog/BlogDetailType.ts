import WidgetImageType from "../Widgets/ImageType";

export type BlogAuthorType = {
  _id: string;
  name?: string;
  image_id?: string;
  description?: string;
  created?: string;
  blog?: string;
  _name_sort?: string;
  updated?: string;
  image?: WidgetImageType;
  url?: string;
  title?: string;
  slug?: string;
  commentsUrl?: string;
  totalPosts?: number;
  _totalPosts?: number;
};

export type BlogCategoryTagType = {
  _id: string;
  title?: string;
  blog?: string;
  _title_sort?: string;
  updated?: string;
  created?: string;
  _totalPosts?: number;
}

export type BlogDetailType = {
  _id: string;
  author_id?: string;
  title?: string;
  slug?: string;
  image_id?: string;
  meta_title?: string;
  meta_description?: string;
  publish_start?: string;
  enable_comments?: boolean;
  categories_ids?: string[];
  tags_ids?: string[];
  cms_tags_ids?: string[];
  enabled?: boolean;
  created?: string;
  version_id?: string;
  description_raw?: string;
  teaser_raw?: string;
  blog?: string;
  _title_sort?: string;
  updated?: string;
  active?: boolean;
  author?: BlogAuthorType;
  categories?: BlogCategoryTagType[];
  image?: WidgetImageType;
  tags?: BlogCategoryTagType[];
  teaser?: string;
  description?: string;
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  translations?: any;
};