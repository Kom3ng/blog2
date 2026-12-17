// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.okay.moe',
	integrations: [mdx({
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
    }), sitemap()],
    markdown: {
        shikiConfig: {
            theme: 'snazzy-light',
        },
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
    },
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: "Iosevka",
            cssVariable: "--font-iosevka",
            weights: [400, 700],
            styles: ["normal", "italic"],
        },
    ],
});
