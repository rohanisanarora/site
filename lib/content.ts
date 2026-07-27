import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const CASE_STUDIES_DIR = path.join(process.cwd(), "content/case-studies");
const TRACKS_FILE = path.join(process.cwd(), "content/tracks.json");

export type CaseStudyTag = "growth" | "product" | "ecom";

export interface CaseStudy {
  slug: string;
  title: string;
  tags: CaseStudyTag[];
  summary: string;
  html: string;
}

export interface Track {
  title: string;
  link: string;
  genre: string;
}

export async function getCaseStudies(filterTags?: CaseStudyTag[]): Promise<CaseStudy[]> {
  const files = fs.readdirSync(CASE_STUDIES_DIR).filter((f) => f.endsWith(".md"));

  const studies = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(CASE_STUDIES_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const processed = await remark().use(remarkHtml).process(content);

      return {
        slug,
        title: (data.title as string) ?? slug,
        tags: (data.tags as CaseStudyTag[]) ?? [],
        summary: (data.summary as string) ?? "",
        html: processed.toString(),
      };
    })
  );

  const filtered = filterTags
    ? studies.filter((s) => s.tags.some((t) => filterTags.includes(t)))
    : studies;

  return filtered.sort((a, b) => a.title.localeCompare(b.title));
}

export function getTracks(): Track[] {
  const raw = fs.readFileSync(TRACKS_FILE, "utf8");
  return JSON.parse(raw) as Track[];
}
