
import { readFileSync } from "node:fs";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";

const site = JSON.parse(readFileSync(new URL("./_data/site.json", import.meta.url), "utf8"));

export default function(eleventyConfig) {

    eleventyConfig.addLayoutAlias("default", "_includes/layouts/default.njk");
    eleventyConfig.addGlobalData('layout', 'layouts/default.njk');
	eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);
    eleventyConfig.addFilter("jsonLd", (value) => JSON.stringify(value).replace(/</g, "\\u003c"));

    eleventyConfig.addPassthroughCopy("ads.txt");
    eleventyConfig.addPassthroughCopy("favicon.ico");
    eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("app/");
    eleventyConfig.addPassthroughCopy("content-box/images");
    eleventyConfig.addPassthroughCopy("content-electronics/images");
    eleventyConfig.addPassthroughCopy("content-electronics/circuit-simulation");
    eleventyConfig.addPassthroughCopy("content-media/images");
    eleventyConfig.addPassthroughCopy("content-software/images");
    eleventyConfig.addPassthroughCopy("content-software/downloads");
    eleventyConfig.addPassthroughCopy("scripts");
    eleventyConfig.addPassthroughCopy("styles");

	eleventyConfig.addPlugin(feedPlugin, {
		type: "atom", 			// "atom", "rss", "json"
		outputPath: "/feed.atom.xml",
		collection: {
			name: "article", 	// iterate over `collections.article`, from "tags: article" in front matter
			limit: 10,     		// 0 means no limit
		},
		metadata: {
			language: site.language,
			title: site.name,
			subtitle: "",
			base: `${site.url}/`,
			author: {
				name: site.name
			}
		}
	});

	eleventyConfig.addPlugin(feedPlugin, {
		type: "json", 			// "atom", "rss", "json"
		outputPath: "/feed.json",
		collection: {
			name: "article", 	// iterate over `collections.article`, from "tags: article" in front matter
			limit: 10,     		// 0 means no limit
		},
		metadata: {
			language: site.language,
			title: site.name,
			subtitle: "",
			base: `${site.url}/`,
			author: {
				name: site.name
			}
		}
	});
};