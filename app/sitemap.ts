import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://connermccarthy.com",
      lastModified: new Date(),
    },
    {
      url: "https://connermccarthy.com/websites",
      lastModified: new Date(),
    },
    {
      url: "https://connermccarthy.com/samples",
      lastModified: new Date(),
    },
  ];
}