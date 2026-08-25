import { headerLinks, sections } from "@/lib/nav";

/** Titles for the screens that only exist as placeholders in this build. */
const extraTitles: Record<string, string> = {
  "/cloud/terminal": "Terminal",
  "/cloud/hazir-yazilimlar": "Hazır Yazılımlar",
  "/cloud/api-dokumantasyon": "Api Dökümantasyon",
  "/cloud/egiticiler": "Eğiticiler",
};

const titles: Record<string, string> = { ...extraTitles };

for (const link of headerLinks) titles[link.href] = link.label;
for (const section of sections) {
  titles[section.href] = section.label;
  titles[section.prefix] = section.label;
  for (const item of section.items) {
    titles[item.href] = item.label;
    for (const child of item.children ?? []) titles[child.href] = child.label;
  }
}

function prettify(segment: string) {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toLocaleUpperCase("tr") + word.slice(1))
    .join(" ");
}

export function pageTitle(segments: string[]) {
  const path = `/${segments.join("/")}`;
  return titles[path] ?? prettify(segments[segments.length - 1] ?? "");
}
