import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  animalImage: f({ image: { maxFileSize: "4MB", maxFileCount: 10 } })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata };
    }),
  animalVideo: f({ video: { maxFileSize: "64MB", maxFileCount: 3 } })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
