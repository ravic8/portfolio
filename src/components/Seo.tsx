import * as React from "react";
import { siteConfig } from "../config/siteConfig";

const ORIGIN = "https://inglorious.in";

type Props = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
};

/**
 * React 19 hoists <title>, <meta> and <link> rendered anywhere in the tree
 * into <head>, so no helmet dependency is needed.
 */
export default function Seo({
  title,
  description,
  path = "/",
  image = "/portrait.jpg",
  type = "website",
}: Props) {
  const url = `${ORIGIN}${path}`;
  const imageUrl = `${ORIGIN}${image}`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
}
