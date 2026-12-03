import { Collection } from "tinacms";

export const PostCollection: Collection = {
  name: "post",
  label: "Posts",
  path: "content/posts",
  fields: [
    {
      type: "string",
      name: "title",
      label: "Title",
      isTitle: true,
      required: true,
    },
    {
      type: "datetime",
      name: "createdAt",
      label: "Created at",
    },
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      isBody: true,
    },
  ],
  ui: {
    router: ({ document }) => `/blog/${document._sys.filename}`,
    beforeSubmit: async ({ values }) => {
      if (!values.createdAt && !values.draft) {
        return {
          ...values,
          createdAt: new Date().toISOString,
        };
      }
      return values;
    },
  },
};
