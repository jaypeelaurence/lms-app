import { z } from 'zod';

export enum RESOURCE_TYPE {
  Video = 'VIDEO',
  Guide = 'GUIDE',
  Script = 'SCRIPT',
  Template = 'TEMPLATE',
}

export const ApiMetaSchema = z.object({
  page: z.number(),
  totalPages: z.number(),
  perPage: z.number(),
  total: z.number(),
});

export const ApisResponseSchema = <T extends z.ZodType>(dataSchema: T) =>
  z.object({
    data: dataSchema,
    meta: ApiMetaSchema.optional(),
  });

export const CategorySchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string(),
  name: z.string(),
});

export const TagSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string(),
  name: z.string(),
  slug: z.string(),
});

export const CoachSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string(),
  firstName: z.string(),
  lastName: z.string().nullable().optional(),
  photoUrl: z.string().nullable().optional(),
  specializations: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
});

export const LibrarySchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string(),
  referenceId: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable().optional(),
  meta: z.object({}).passthrough(),
});

export const ResourceSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string(),
  type: z.nativeEnum(RESOURCE_TYPE),
  title: z.string(),
  description: z.string().nullable().optional(),
  referenceUrl: z.string().nullable().optional(),
  photoUrl: z.string().nullable().optional(),
  categoryId: z.string().uuid().nullable().optional(),
  category: CategorySchema.nullable().optional(),
  tags: z.array(TagSchema).nullable().optional(),
});

export const WorkshopSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string(),
  title: z.string(),
  description: z.string().nullable().optional(),
  eventDate: z.string().nullable().optional(),
  categoryId: z.string().uuid().nullable().optional(),
  category: CategorySchema.nullable().optional(),
  resources: z.array(ResourceSchema).nullable().optional(),
});

export const LibraryTagSchema = z.object({
  createdAt: z.string(),
  libraryId: z.string().uuid(),
  tagId: z.string().uuid(),
  library: LibrarySchema.nullable().optional(),
  tag: TagSchema.nullable().optional(),
});

export const WorkshopResourceSchema = z.object({
  createdAt: z.string(),
  workshopId: z.string().uuid(),
  resourceId: z.string().uuid(),
});

export const DocumentSchema = LibrarySchema;
export const DocumentWorkshopSchema = WorkshopResourceSchema;
export const CourseSchema = ResourceSchema;
export const ResourceTagSchema = LibraryTagSchema;

export type API_META = z.infer<typeof ApiMetaSchema>;
export type API_RESPONSE<TData> = {
  data: TData;
  meta?: API_META;
};
export type CATEGORY = z.infer<typeof CategorySchema>;
export type DOCUMENT = z.infer<typeof DocumentSchema>;
export type DOCUMENT_WORKSHOP = z.infer<typeof DocumentWorkshopSchema>;
export type COURSE = z.infer<typeof CourseSchema>;
export type WORKSHOP = z.infer<typeof WorkshopSchema>;
export type RESOURCE_TAG = z.infer<typeof ResourceTagSchema>;
export type TAG = z.infer<typeof TagSchema>;
export type RESOURCE = z.infer<typeof ResourceSchema>;
export type COACH = z.infer<typeof CoachSchema>;
export type LIBRARY = z.infer<typeof LibrarySchema>;
export type LIBRARY_TAG = z.infer<typeof LibraryTagSchema>;
export type WORKSHOP_RESOURCE = z.infer<typeof WorkshopResourceSchema>;
