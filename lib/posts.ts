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
  draft?: boolean;
};

export type PostMeta = Frontmatter & {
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
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(date));
}

function getSlugFromFile(fileName: string) {
  return fileName.replace(/\.mdx?$/, "");
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => /\.mdx?$/.test(fileName))
    .map((fileName) => {
      const filePath = path.join(postsDirectory, fileName);
      const source = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(source);

      if (!isValidFrontmatter(data)) {
        throw new Error(`Invalid frontmatter in ${fileName}`);
      }

      return {
        ...data,
        slug: getSlugFromFile(fileName),
        formattedDate: formatDate(data.date),
        readingTime: readingTime(content).text,
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
}

export function getPostBySlug(slug: string): Post | null {
  const candidates = [`${slug}.mdx`, `${slug}.md`];
  const fileName = candidates.find((candidate) => fs.existsSync(path.join(postsDirectory, candidate)));

  if (!fileName) {
    return null;
  }

  const filePath = path.join(postsDirectory, fileName);
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);

  if (!isValidFrontmatter(data) || data.draft) {
    return null;
  }

  return {
    ...data,
    slug,
    content,
    formattedDate: formatDate(data.date),
    readingTime: readingTime(content).text,
  };
}
