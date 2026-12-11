declare interface AccountRights {
  publicationIds: string[];
  issueIds: string[];
  videoIds: string[];
  podcastIds: string[];
  articleIds: string[];
}

declare interface Article {
  id: string;
  releaseDate: string;
  lastUpdate: string;
  primeImage?: ArticleImage;
  title: string;
  surTitle?: string;
  subTitle?: string;
  author?: string;
  theme?: string;
  subTheme?: string;
  elements: ArticleElement[];
  preview?: string;
  wordCount: number;
  abstractLayout?: string;
  templateId: string;
  issueId?: string;
  articleNumber?: number;
  pages?: number[];
  themeTags: string[];
  publicationId?: string;
  formattedUrl?: string;
  language?: string;
  mediaTrackId?: string;
  isAdvertisement: boolean;
  articlePath?: string;
  isDigitalArticle: boolean;
  readingTime: number;
}

declare interface ArticleContentPage extends ArticleContentPageRaw {
  items: ArticleShort[];
}

declare interface ArticleContentPageRaw {
  items: ArticleShortRaw[];
  nextPageToken?: string;
  prevPageToken?: string;
  publications: PublicationReference[];
  issues: IssueReferenceRaw[];
}

declare interface ArticleElement {
  type: string;
}

declare interface ArticleFilter {
  ids?: string[];
  issueIds?: string[];
  publicationIds?: string[];
  topicIds?: string[];
}

declare interface ArticleImage {
  type: string;
  url: string;
  caption?: string;
  width: number;
  height: number;
}

declare class Articles {
  #private;
  constructor(instance: CGS);
  getArticle(articleId: string): Promise<Article>;
  getArticles(
    filter: ArticleFilter,
    orderBy?: ArticleSort[],
    paging?: PagingInfo,
  ): Promise<ArticleContentPage>;
}

declare interface ArticlesBlock extends ArticlesBlockRaw {
  firstPage: ArticleContentPage;
}

declare interface ArticlesBlockRaw extends Block {
  type: "articles";
  firstPage: ArticleContentPageRaw;
}

declare interface ArticleShort extends ArticleShortRaw {
  publication?: PublicationReference;
  issue?: IssueReferenceRaw;
}

declare interface ArticleShortRaw {
  id: string;
  releaseDate: string;
  primeImage?: ArticleImage;
  title: string;
  theme?: string;
  preview: string;
  issueId?: string;
  publicationId?: string;
  formattedUrl?: string;
  mediaTrackId?: string;
  readingTime: number;
}

declare type ArticleSort = "releaseDateAsc" | "releaseDateDesc";

declare class Auth {
  #private;
  constructor(instance: CGS);
  isAuthenticated(): boolean;
  logout(): void;
  refresh(): Promise<boolean>;
  validate(externalToken: string): Promise<boolean>;
}

declare interface Block {
  id: string;
  provider: {
    contentIdentifier: string;
  };
  header: {
    title: {
      key?: string;
      raw: string;
    };
    subtitle?: {
      key?: string;
      raw: string;
    };
    action?: {
      display: "chevron" | "plus";
      destination: {
        title: {
          key?: string;
          raw: string;
        };
        type: "blocks";
        blocks: BlockItem[];
      };
    };
  };
  layout: {
    cell: {
      kind: string;
      style: string;
    };
    axis: "horizontal" | "vertical";
    displayCap?: number;
  };
}

declare interface BlockContentPage {
  items: BlockItem[];
  nextPageToken?: string;
  prevPageToken?: string;
}

declare type BlockItem =
  ArticlesBlock | IssuesBlock | PublicationsBlock | VideosBlock;

declare interface Box {
  issueId: string;
  height: number;
  width: number;
  top: number;
  left: number;
  page: number;
  target: string;
  type: BoxType;
}

declare type BoxType = "article" | "link";

declare class CGS {
  constructor(licenseKey: string, env?: Env);
  auth: Auth;
  articles: Articles;
  issues: Issues;
  medias: Medias;
  publications: Publications;
  reader: Reader;
  skeletons: Skeletons;
  videos: Videos;
  user: User;
  triggers: Triggers;
}

declare type CGSSharePlatform =
  "facebook" | "x" | "linkedin" | "email" | "linkCopied";

declare type CGSTrigger =
  | Exclude<
      CGSTriggerEvent,
      {
        href: string;
      }
    >
  | (Extract<
      CGSTriggerEvent,
      {
        href: string;
      }
    > & {
      /** Replaces the link's navigation with navigate(href) (SPA routing). No-op on a cmd/ctrl/shift/alt-click. */
      intercept(navigate: (href: string) => void): void;
    });

declare interface CGSTriggerContent {
  id: string;
  title: string;
  publicationId?: string;
}

declare type CGSTriggerEvent = (
  | {
      type: "issue.click";
      issue: CGSTriggerContent;
      href: string;
    }
  | {
      type: "issue.locked";
      issue: CGSTriggerContent;
      href: string;
    }
  | {
      type: "issue.view";
      issue: CGSTriggerContent;
    }
  | {
      type: "issue.share";
      issue: CGSTriggerContent;
      platform: CGSSharePlatform;
    }
  | {
      type: "article.click";
      article: CGSTriggerContent;
      href: string;
    }
  | {
      type: "article.view";
      article: CGSTriggerContent;
    }
  | {
      type: "article.close";
      article: CGSTriggerContent;
    }
  | {
      type: "article.favorite";
      article: CGSTriggerContent;
    }
  | {
      type: "article.unfavorite";
      article: CGSTriggerContent;
    }
  | {
      type: "article.options";
      article: CGSTriggerContent;
    }
  | {
      type: "article.share";
      article: CGSTriggerContent;
      platform: CGSSharePlatform;
    }
  | {
      type: "publication.click";
      publication: {
        id: string;
        title: string;
      };
      href: string;
    }
  | {
      type: "header.link";
      title: string;
      href: string;
    }
  | {
      type: "carousel.previous";
    }
  | {
      type: "carousel.next";
    }
  /** PDF reader enrichment (link or article); the link is `box.target`. */
  | {
      type: "box.click";
      box: Box;
    }
  | {
      type: "page.view";
      page: number;
      totalPages: number;
      isDoublePage: boolean;
    }
  /** PDF reader zoom in from the minimum zoom, once per page displayed. */
  | {
      type: "page.zoom";
      page: number;
      isDoublePage: boolean;
    }
  | {
      type: "page.bookmark";
      page: number;
    }
  | {
      type: "page.unbookmark";
      page: number;
    }
  /** PDF reader zoom level change, other than the zoom in sent as `page.zoom`. */
  | {
      type: "zoom.change";
      zoom: number;
    }
  | {
      type: "summary.open";
    }
  | {
      type: "summary.close";
    }
) & {
  section?: CGSTriggerSection;
  sectionIndex?: number;
};

declare interface CGSTriggerSection {
  id?: string;
  title?: string;
}

declare type ContentSource =
  | "book"
  | "comic"
  | "corporate"
  | "feed"
  | "magazine"
  | "newsPaper"
  | "sponsored"
  | "unknown";

declare type ContentType = "article" | "pdf" | "unknown" | "video";

declare type Env = "development" | "preprod" | "production" | "staging";

declare interface FavoriteArticle {
  id: string;
  date: string;
}

declare interface Image_2 {
  url: string;
}

declare interface Issue {
  id: string;
  title: string;
  publicationId: string;
  releaseDate: string;
  paperReleaseDate: string;
  issueNumber?: number;
  hasArticles: boolean;
  adPageNumber?: number;
  cover?: Image_2;
  pageCount?: number;
  ratio?: number;
  pdfEncryptionVersion: number;
  version: number;
}

declare interface IssueContentPage extends IssueContentPageRaw {
  items: IssueShort[];
}

declare interface IssueContentPageRaw {
  items: IssueShortRaw[];
  nextPageToken?: string;
  prevPageToken?: string;
  publications: PublicationReference[];
}

declare interface IssueFilter {
  ids?: string[];
  publicationIds?: string[];
  topicIds?: string[];
}

declare interface IssueReferenceRaw {
  id: string;
  title: string;
  publicationId: string;
  cover?: Image_2;
}

declare class Issues {
  #private;
  constructor(instance: CGS);
  getIssue(issueId: string): Promise<Issue>;
  getAddIns(issueId: string, paging?: PagingInfo): Promise<IssueContentPage>;
  getIssues(
    filter: IssueFilter,
    orderBy?: IssueSort[],
    paging?: PagingInfo,
  ): Promise<IssueContentPage>;
}

declare interface IssuesBlock extends IssuesBlockRaw {
  firstPage: IssueContentPage;
}

declare interface IssuesBlockRaw extends Block {
  type: "issues";
  firstPage: IssueContentPageRaw;
}

declare interface IssueShort extends IssueShortRaw {
  publication: PublicationReference;
}

declare interface IssueShortRaw {
  id: string;
  title: string;
  publicationId: string;
  releaseDate: string;
  paperReleaseDate: string;
  issueNumber?: number;
  cover?: Image_2;
}

declare type IssueSort = "releaseDateAsc" | "releaseDateDesc" | "title";

declare type Listener<T> = (state: T) => void;

declare interface Media {
  id: string;
  name: string;
  description?: string;
  creationDate: string;
  color?: string;
  logoUrl?: string;
  certifications: string[];
  publications: PublicationReference[];
  pages: MediaPage[];
}

declare interface MediaContentPage {
  items: MediaShort[];
  nextPageToken?: string;
  prevPageToken?: string;
}

declare interface MediaFilter {
  ids?: string[];
  publicationIds?: string[];
  topicIds?: string[];
}

declare interface MediaPage {
  id: string;
  skeletonId?: string;
  contentIdentifier?: string;
  contentType?: string;
  publicationId?: string;
  title: {
    key: string;
    raw: string;
  };
  type: "skeleton" | "publicationPage" | "feed";
}

declare interface MediaReference {
  id: string;
  name: string;
  color?: string;
  logoUrl?: string;
}

declare class Medias {
  #private;
  constructor(instance: CGS);
  getMedia(mediaId: string): Promise<Media>;
  getCatalog(paging?: PagingInfo): Promise<MediaContentPage>;
  getMedias(
    filter: MediaFilter,
    orderBy?: MediaSort[],
    paging?: PagingInfo,
  ): Promise<MediaContentPage>;
}

declare interface MediaShort {
  id: string;
  name: string;
  creationDate: string;
  logoUrl?: string;
}

declare type MediaSort = "title";

declare interface PagingInfo {
  limit?: number;
  pageToken?: string;
}

declare interface Profile {
  ids: string[];
  id: string;
}

declare interface PublicationContentPage extends PublicationContentPageRaw {
  items: PublicationShort[];
}

declare interface PublicationContentPageRaw {
  items: PublicationShortRaw[];
  nextPageToken?: string;
  prevPageToken?: string;
  medias: MediaReference[];
}

declare interface PublicationFilter {
  ids?: string[];
  topicIds?: string[];
}

declare interface PublicationReference {
  id: string;
  title: string;
  releaseFrequencyId: string;
  mediaId?: string;
  topicIds: string[];
  type: ContentType;
  source: ContentSource;
}

declare class Publications {
  #private;
  constructor(instance: CGS);
  getPublication(publicationId: string): Promise<PublicationShort>;
  getPublications(
    filter: PublicationFilter,
    orderBy?: PublicationSort[],
    paging?: PagingInfo,
  ): Promise<PublicationContentPage>;
}

declare interface PublicationsBlock extends PublicationsBlockRaw {
  firstPage: PublicationContentPage;
}

declare interface PublicationsBlockRaw extends Block {
  type: "publications";
  firstPage: PublicationContentPageRaw;
}

declare interface PublicationShort extends PublicationShortRaw {
  media?: MediaReference;
}

declare interface PublicationShortRaw {
  id: string;
  title: string;
  releaseFrequencyId: string;
  mediaId?: string;
  type: ContentType;
  source: ContentSource;
  lastIssue: IssueShortRaw;
  topicIds: string[];
}

declare type PublicationSort = "releaseDateAsc" | "releaseDateDesc" | "title";

declare class Reader {
  #private;
  constructor(instance: CGS);
  getTicket(issueId: string): Promise<Ticket | undefined>;
  getArticles(ticket: string): Promise<Article[]>;
  getEnrichments(ticket: string): Promise<Box[]>;
  getTiles(ticket: string): Promise<TilesReaderInfo>;
}

declare class Skeletons {
  #private;
  constructor(instance: CGS);
  getSkeleton(
    skeletonId: string,
    paging?: PagingInfo,
  ): Promise<BlockContentPage>;
  getArticleBlock(
    contentIdentifier: string,
    paging?: PagingInfo,
  ): Promise<ArticleContentPage>;
  getIssueBlock(
    contentIdentifier: string,
    paging?: PagingInfo,
  ): Promise<IssueContentPage>;
  getPublicationBlock(
    contentIdentifier: string,
    paging?: PagingInfo,
  ): Promise<PublicationContentPage>;
  getVideoBlock(
    contentIdentifier: string,
    paging?: PagingInfo,
  ): Promise<VideoContentPage>;
}

declare class Store<T> {
  #private;
  constructor(initial: T);
  get: () => T;
  set: (next: T) => void;
  subscribe: (listener: Listener<T>) => () => boolean;
}

declare interface Ticket {
  environment: string;
  userId: number;
  ticket: string;
  issueId: number;
  hasArticles: boolean;
  publicationId: number;
  publicationTitle: string;
  version: number;
  preview: boolean;
  hasEnrichment: boolean;
  adPageNumber?: number;
  expirationDate: string;
  paperReleaseDate: string;
  ratio?: number;
}

declare interface TilesMetadata {
  height: number;
  width: number;
  path: string;
  tile_col_count: number;
  tile_height: number;
  tile_row_count: number;
  tile_width: number;
  transformations: {
    [path: string]: [number, number];
  };
}

declare interface TilesReaderInfo {
  pages: {
    number: number;
    hd: TilesMetadata;
    ld: string;
    tn: string;
    width: number;
    height: number;
  }[];
  host: string;
}

declare class Triggers {
  send(
    event: CGSTriggerEvent,
    onTrigger?: (trigger: CGSTrigger) => void,
    click?: MouseEvent,
  ): void;
}

declare class User {
  #private;
  accountRights: Store<AccountRights>;
  favoriteArticles: Store<FavoriteArticle[]>;
  profile: Store<Profile>;
  constructor(instance: CGS);
  ready(): Promise<void>;
  load(): Promise<void>;
  reset(): void;
  saveProfile(): void;
  getAccountRights(): Promise<void>;
  getFavoriteArticles(): Promise<void>;
  addFavoriteArticle(articleId: string): Promise<void>;
  removeFavoriteArticle(articleId: string): Promise<void>;
  hasRight: (
    type: keyof AccountRights,
    id: string,
    publicationId?: string | undefined,
    rights?: AccountRights,
  ) => boolean;
  setProfiles(ids: string[]): void;
  setProfileId(id: string): void;
}

declare interface Video {
  id: string;
  publicationId: string;
  releaseDate: string;
  title: string;
  summary?: string;
  format: VideoFormat;
  creators: string[];
  language: string;
  tags: string[];
  width: number;
  height: number;
  duration: number;
  isOnline: boolean;
  cover: Image_2;
  sponsored: boolean;
  url: string;
}

declare interface VideoContentPage extends VideoContentPageRaw {
  items: VideoShort[];
}

declare interface VideoContentPageRaw {
  items: VideoShortRaw[];
  nextPageToken?: string;
  prevPageToken?: string;
  publications: PublicationReference[];
}

declare interface VideoFilter {
  ids?: string[];
  publicationIds?: string[];
  topicIds?: string[];
}

declare type VideoFormat = "short";

declare class Videos {
  #private;
  constructor(instance: CGS);
  getVideo(videoId: string): Promise<Video>;
  getVideos(
    filter: VideoFilter,
    orderBy?: VideoSort[],
    paging?: PagingInfo,
  ): Promise<VideoContentPage>;
}

declare interface VideosBlock extends VideosBlockRaw {
  firstPage: VideoContentPage;
}

declare interface VideosBlockRaw extends Block {
  type: "videos";
  firstPage: VideoContentPageRaw;
}

declare interface VideoShort extends VideoShortRaw {
  publication: PublicationReference;
}

declare interface VideoShortRaw {
  id: string;
  title: string;
  publicationId: string;
  releaseDate: string;
  cover?: Image_2;
}

declare type VideoSort = "releaseDateAsc" | "releaseDateDesc";

type PartialExcept<T, K extends keyof T> = Omit<Partial<T>, K> & Pick<T, K>;
declare enum TextToSpeechStatus {
  Inactive = "inactive",
  Paused = "paused",
  Playing = "playing",
}
type Ambient = "auto" | "dark" | "light";
type ArticleTemplate = "default" | "full-height" | "half-width";
type EnrichmentIconSet = "custom" | "standard" | false;
type PartialConfig = PartialExcept<
  Config,
  "target" | "cgsInstance" | "issueId"
>;
type ScrollMode = "horizontal" | "vertical";
interface Config {
  _backCoverAdDelay: number;
  _backCoverSaveSeen: boolean;
  _debug: boolean;
  _splashScreenDelay: number;
  target: HTMLElement;
  cgsInstance: CGS;
  issueId: string;
  endpoint: Endpoint | string;
  language: "ca" | "de" | "en" | "es" | "fr" | "it" | "nl";
  logo: string;
  titleDateFormat: string;
  startPage: number;
  startArticle?: string;
  zoomMin: number;
  zoomMax: number;
  ambient: {
    enabled: boolean;
    default: Ambient;
  };
  ambientArticle: {
    enabled: boolean;
    default: Ambient;
  };
  articles: {
    enabled: boolean;
    boxes: boolean;
    enrichmentsIconSet: EnrichmentIconSet;
    forceTemplate?: ArticleTemplate;
    allowTextSelection: boolean;
    croppedImages: boolean;
  };
  bookmarkArticle: {
    enabled: boolean;
    bookmarkedArticles: string[];
    set: boolean | ((articleId: string) => boolean);
    unset: boolean | ((articleId: string) => boolean);
  };
  bookmarkPage: {
    enabled: boolean;
    bookmarkedPages: number[];
    libraryCta: () => void;
    set: boolean | ((page: number) => boolean);
    unset: boolean | ((page: number) => boolean);
  };
  flatplan: {
    enabled: boolean;
    default: boolean;
  };
  fonts: {
    family: string;
    source: string;
    descriptors: FontFaceDescriptors;
  }[];
  pageMode: "double" | "single" | "responsive";
  print: {
    page: boolean;
    pageCheck?: (data: {
      currentPage: number;
      isDoublePage: boolean;
    }) => Promise<{
      enabled: boolean;
      message: string;
    }>;
    article: boolean;
  };
  renewTicket: {
    enabled: boolean;
    lifetime: number;
    headers: any;
    url: string;
  };
  scrollMode: {
    enabled: boolean;
    default: ScrollMode;
  };
  search: {
    enabled: boolean;
    default: boolean;
    onSearch?: (text: string) => Promise<
      {
        highlights: string[];
        mid: string;
      }[]
    >;
  };
  share: {
    enabled: boolean;
    default: boolean;
    link: string;
    platforms: ("facebook" | "twitter" | "x" | "linkedin" | "email")[];
  };
  shareArticle: {
    enabled: boolean;
    default: boolean;
    baseUrl?: string;
    imagePlaceholder?: string;
  };
  summary: {
    enabled: boolean;
    default: boolean;
    imagesPlaceholder?: string;
  };
  textToSpeech: {
    enabled: boolean;
    portal?: (instance?: TextToSpeech) => void;
  };
  tutorial: {
    enabled: boolean;
  };
  watermark: {
    enabled: boolean;
    text: string;
  };
  listen: boolean;
  closeButton: () => void;
  downloadButton?: () => void;
  onTrigger?: (trigger: CGSTrigger) => void;
}
interface Endpoint {
  articles?: string;
  images?: string;
  fallback?: string;
  material?: string;
  pages?: string;
  resources?: string;
}
interface TextToSpeech {
  isSupported: boolean;
  status: TextToSpeechStatus;
  title: string;
  utterance: SpeechSynthesisUtterance;
}

declare function init(config: PartialConfig): void;
declare function destroy(): void;

export { PartialConfig, destroy, init };
