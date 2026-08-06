import CMS from "@sveltia/cms";

CMS.init({
  config: {
    load_config_file: false,
    backend: {
      name: "github",
      repo: "merrymade/webstead",
    },
    media_folder: "/src/assets/media",
    // public_folder: "/media",

    collections: [
      {
        name: "writs",
        label: "Writs",
        label_singular: "Writ",
        folder: "src/inning/writs",
        fields: [
          { label: "Draft", name: "draft", widget: "boolean", default: true },
          { label: "Title", name: "title", widget: "string" },
          { label: "About", name: "about", widget: "string" },
          {
            label: "Cover Image",
            name: "cover",
            widget: "object",
            required: false,
            fields: [
              { label: "Source", name: "src", widget: "image" },
              { label: "Alt", name: "alt", widget: "string" },
              { label: "Caption", name: "caption", widget: "string", required: false },
              { label: "Credits", name: "credits", widget: "string", required: false },
              { label: "Link", name: "link", widget: "string", type: "url", required: false },
            ],
          },
          { label: "First Published", name: "published", widget: "datetime", type: "date" },
          {
            label: "Last Updated",
            name: "updated",
            widget: "datetime",
            type: "date",
            required: false,
          },
          {
            label: "Category",
            name: "category",
            widget: "select",
            required: false,
            options: ["Category 1", "Category 2"],
          },
          { label: "Body", name: "body", widget: "richtext" },
        ],
      },
    ],
  },
});

// CMS.registerPreviewStyle(filePath);
// CMS.registerEditorComponent(definition);
