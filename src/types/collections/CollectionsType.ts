import { BlogCollectionType } from "./BlogCollectionType";
import { BookDirectCollectionType } from "./BookDirectCollectionType";
import { EventCollectionType } from "./EventCollectionType";
import { ListingCollectionType } from "./ListingCollectionType";
import { MediaGalleryAlbumCollectionType, MediaGalleryAlbumItemCollectionType } from "./MediaGalleryCollectionType";
import { NavCollectionType } from "./NavigationCollectionType";
import { OfferCollectionType } from "./OfferCollectionType";
import { TrailCollectionType } from "./TrailCollectionType";

export type CollectionsType =
  | BlogCollectionType
  | BookDirectCollectionType
  | EventCollectionType
  | ListingCollectionType
  | MediaGalleryAlbumCollectionType
  | MediaGalleryAlbumItemCollectionType
  | NavCollectionType
  | OfferCollectionType
  | TrailCollectionType;