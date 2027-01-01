import { found } from "./found";
/* 搜索结果里出现过这个网址，或同一网站的页面 */
export const checked = new Set([
  ...Object.values(found).flat().map((x) => x[5]),
  "https://www.w3.org/TR/clreq/", "https://users.cs.northwestern.edu/~hunicke/MDA.pdf", "https://studio.blender.org/films/",
  "https://blog.sakugabooru.com", "https://www.davidbordwell.net/blog/", "https://animationobsessive.substack.com", "https://vangoghletters.org/vg/",
  "https://www.thetype.com", "https://publicdomainreview.org", "https://www.shidianguji.com", "https://zh.wikisource.org",
]);
