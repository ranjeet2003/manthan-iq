/**
 * Shared content types for Manthan IQ.
 * All static content in /data conforms to these types so that a future
 * CMS / API can replace the local files without touching UI components.
 */

/** Keys of icons available in components/shared/icon.tsx */
export type IconKey =
  | "landmark"
  | "scale"
  | "clipboard-check"
  | "school"
  | "graduation-cap"
  | "book-open"
  | "building"
  | "map"
  | "newspaper"
  | "file-text"
  | "scroll-text"
  | "network"
  | "library"
  | "notebook-pen"
  | "target"
  | "users"
  | "languages"
  | "repeat"
  | "lightbulb"
  | "compass"
  | "layers"
  | "monitor-play"
  | "radio"
  | "timer"
  | "list-checks"
  | "pen-line"
  | "calendar-days"
  | "clock"
  | "smartphone"
  | "headphones"
  | "file-check"
  | "chart"
  | "history"
  | "mountain"
  | "coins"
  | "atom"
  | "leaf"
  | "flag"
  | "badge-check"
  | "route"
  | "sprout"
  | "hourglass"
  | "brain";

/** Visual themes for generated thumbnails (see components/shared/thumbnail.tsx) */
export type ThumbTheme =
  | "navy"
  | "teal"
  | "maroon"
  | "forest"
  | "indigo"
  | "plum"
  | "ochre"
  | "slate";

export type ExamId =
  | "uppcs"
  | "ro-aro"
  | "upsssc-pet"
  | "beo"
  | "tgt-pgt"
  | "super-tet"
  | "heo"
  | "other-state";

export interface Exam {
  id: ExamId;
  /** Short label used on chips and cards, e.g. "UPPCS" */
  shortName: string;
  /** Full Hindi name */
  name: string;
  conductingBody: string;
  description: string;
  stages: string[];
  icon: IconKey;
  theme: ThumbTheme;
}

export type CourseMode = "live" | "recorded";

export interface Faq {
  question: string;
  answer: string;
}

export interface CurriculumModule {
  title: string;
  lessons: number;
  topics: string[];
}

export interface Feature {
  icon: IconKey;
  title: string;
  detail: string;
}

export interface Course {
  slug: string;
  title: string;
  /** One-line summary shown under the title */
  tagline: string;
  exam: ExamId;
  mode: CourseMode;
  language: string;
  /** Human readable duration, e.g. "6 महीने" */
  duration: string;
  durationMonths: number;
  /** Access validity, e.g. "12 महीने" */
  validity: string;
  /** ISO date of batch start (sample) */
  startDate: string;
  schedule: string;
  /** MRP in INR */
  price: number;
  /** Offer price in INR */
  salePrice: number;
  /** Relative order used for "popularity" sorting (higher = shown first). Editorial, not a sales metric. */
  popularity: number;
  featured: boolean;
  badge?: string;
  facultyIds: string[];
  thumbnail: { theme: ThumbTheme; icon: IconKey; label: string };
  highlights: string[];
  overview: string[];
  outcomes: string[];
  curriculum: CurriculumModule[];
  features: Feature[];
  faqs: Faq[];
}

export interface Faculty {
  id: string;
  name: string;
  role: string;
  subjects: string[];
  bio: string;
  /** Profiles are sample data until real faculty details are supplied. */
  isSample: true;
}

export type TestSeriesType = "prelims" | "mains" | "subject" | "pyq";

export interface TestScheduleItem {
  title: string;
  /** ISO date (sample) */
  date: string;
  syllabus: string;
}

export interface TestSeries {
  slug: string;
  title: string;
  exam: ExamId;
  type: TestSeriesType;
  description: string;
  testsCount: number;
  questionsPerTest: string;
  durationPerTest: string;
  language: string;
  mode: string;
  startDate: string;
  validity: string;
  price: number;
  salePrice: number;
  features: string[];
  schedule: TestScheduleItem[];
  theme: ThumbTheme;
}

export type ArticleCategory =
  | "daily"
  | "analysis"
  | "editorial"
  | "monthly"
  | "up-special";

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  list?: string[];
}

export interface PracticeQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  /** ISO date (sample publication date) */
  date: string;
  readMinutes: number;
  excerpt: string;
  /** e.g. "सामान्य अध्ययन-II · राजव्यवस्था" */
  syllabusTag: string;
  tags: string[];
  keyPoints: string[];
  body: ArticleSection[];
  relevance: { prelims: string; mains: string };
  practiceQuestion: PracticeQuestion;
  mainsQuestion?: string;
  featured?: boolean;
}

export type ResourceCategory =
  | "ncert"
  | "pyq"
  | "syllabus"
  | "notes"
  | "mind-maps"
  | "monthly";

export interface StudyResource {
  id: string;
  title: string;
  category: ResourceCategory;
  exams: ExamId[];
  format: string;
  /** Approximate page count of the planned PDF */
  pages: number;
  language: string;
  /** ISO date */
  updated: string;
  description: string;
  contents: string[];
  /**
   * Local or remote file URL. Leave undefined until a real file exists —
   * the UI then shows an honest "coming soon" state instead of a broken link.
   */
  fileUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  exam: string;
  district: string;
  quote: string;
  /** All testimonials are demo content until verified reviews are supplied. */
  isDemo: true;
}

export interface Video {
  /** YouTube video ID */
  id: string;
  /** First part of the YouTube title, usually the exam */
  topic: string;
  title: string;
  /** ISO date of publication */
  date: string;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

/** Lightweight course shape passed to client components (cards, explorers). */
export type CourseSummary = Pick<
  Course,
  | "slug"
  | "title"
  | "tagline"
  | "exam"
  | "mode"
  | "language"
  | "duration"
  | "startDate"
  | "price"
  | "salePrice"
  | "popularity"
  | "featured"
  | "badge"
  | "facultyIds"
  | "thumbnail"
  | "highlights"
>;

/** Article without its body, for listings. */
export type ArticleSummary = Omit<Article, "body" | "practiceQuestion" | "mainsQuestion" | "relevance">;
