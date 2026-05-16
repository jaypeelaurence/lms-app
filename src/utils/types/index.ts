import ROUTE from './route';

export {
  ApiMetaSchema,
  CategorySchema,
  DocumentSchema,
  DocumentWorkshopSchema,
  CourseSchema,
  ApisResponseSchema,
  WorkshopSchema,
  ResourceTagSchema,
  TagSchema,
  ResourceSchema,
  CoachSchema,
  LibrarySchema,
  LibraryTagSchema,
  WorkshopResourceSchema,
} from './models';
export { RESOURCE_TYPE } from './models';
export type {
  API_META,
  API_RESPONSE,
  CATEGORY,
  DOCUMENT,
  DOCUMENT_WORKSHOP,
  COURSE,
  WORKSHOP,
  RESOURCE_TAG,
  TAG,
  RESOURCE,
  COACH,
  LIBRARY,
  LIBRARY_TAG,
  WORKSHOP_RESOURCE,
} from './models';

interface SORT_OPTION {
  label: string;
  value: string;
  alias?: string;
}

type ERROR = {
  status: 400 | 401 | 403 | 404 | 422 | 429 | 500;
  data?: { message?: string | string[] };
  [key: string]: any;
};

interface LoginResponse {
  data: { access_token: string };
}

type RegisterResponse = Record<string, never>;

export type { ROUTE, ERROR, LoginResponse, RegisterResponse, SORT_OPTION };
