import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const postsDirectory = path.join(process.cwd(), "content", "writing");

type Frontmatter = {
  title: string;
  description: string;
  date: string;
  category: string;
  tags?: string[];
  draft?: boolean;
};

type NormalizedFrontmatter = Omit<Frontmatter, "tags"> & {
  tags: string[];
};

export type PostMeta = NormalizedFrontmatter & {
  slug: string;
  formattedDate: string;
  readingTime: string;
};

export type Post = PostMeta & {
  content: string;
};

function isValidFrontmatter(data: Record<string, unknown>): data is Frontmatter {
  return (
    typeof data.title === "string" &&
    typeof data.description === "string" &&
    typeof data.date === "string" &&
    typeof data.category === "string"
    && (data.tags === undefined || (Array.isArray(data.tags) && data.tags.every((tag) => typeof tag === "string")))
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(date));
}

function getPostFiles(directory = postsDirectory): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return getPostFiles(entryPath);
    }

    return /\.mdx?$/.test(entry.name) ? [entryPath] : [];
  });
}

function getSlugFromFile(filePath: string) {
  return path
    .relative(postsDirectory, filePath)
    .replace(/\\/g, "/")
    .replace(/\.mdx?$/, "");
}

function normalizeSlug(slug: string | string[]) {
  const segments = (Array.isArray(slug) ? slug : slug.split("/")).filter(Boolean);

  if (segments.length === 0 || segments.some((segment) => segment === "." || segment === "..")) {
    return null;
  }

  return segments.join("/");
}

export function getPostPath(slug: string) {
  return `/writing/${slug.split("/").map(encodeURIComponent).join("/")}`;
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return getPostFiles()
    .map((filePath) => {
      const source = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(source);

      if (!isValidFrontmatter(data)) {
        throw new Error(`Invalid frontmatter in ${path.relative(postsDirectory, filePath)}`);
      }

      return {
        ...data,
        tags: data.tags ?? [],
        slug: getSlugFromFile(filePath),
        formattedDate: formatDate(data.date),
        readingTime: readingTime(content).text,
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
}

export function getPostBySlug(slug: string | string[]): Post | null {
  const normalizedSlug = normalizeSlug(slug);

  if (!normalizedSlug || !fs.existsSync(postsDirectory)) {
    return null;
  }

  const filePath = getPostFiles().find((file) => getSlugFromFile(file) === normalizedSlug);

  if (!filePath) {
    return null;
  }

  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);

  if (!isValidFrontmatter(data) || data.draft) {
    return null;
  }

  return {
    ...data,
    tags: data.tags ?? [],
    slug: normalizedSlug,
    content,
    formattedDate: formatDate(data.date),
    readingTime: readingTime(content).text,
  };
}

export function getAllTags() {
  const tagCounts = new Map<string, number>();

  getAllPosts().forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    });
  });

  return [...tagCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
}

export function getPostsByTag(tag: string) {
  return getAllPosts().filter((post) => post.tags.includes(tag));
}
