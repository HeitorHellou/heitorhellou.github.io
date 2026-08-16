import matter from "gray-matter";

export type PostMeta = {
  title: string;
  date: string;
  description: string;
};

export type ParsedPost = {
  meta: PostMeta;
  body: string;
};

export type PageMeta = {
  title: string;
  description: string;
};

export type ParsedPage = {
  meta: PageMeta;
  body: string;
};

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

function requireNonEmptyString(
  value: unknown,
  field: string,
  source: string,
): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(
      `${source}: frontmatter field "${field}" must be a non-empty string`,
    );
  }
  return value;
}

function requireIsoDate(value: unknown, source: string): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && isoDatePattern.test(value)) {
    return value;
  }
  throw new Error(
    `${source}: frontmatter field "date" must be a YYYY-MM-DD date`,
  );
}

export function parsePost(fileContents: string, source: string): ParsedPost {
  const { data, content } = matter(fileContents);
  return {
    meta: {
      title: requireNonEmptyString(data.title, "title", source),
      date: requireIsoDate(data.date, source),
      description: requireNonEmptyString(
        data.description,
        "description",
        source,
      ),
    },
    body: content,
  };
}

export function parsePage(fileContents: string, source: string): ParsedPage {
  const { data, content } = matter(fileContents);
  return {
    meta: {
      title: requireNonEmptyString(data.title, "title", source),
      description: requireNonEmptyString(
        data.description,
        "description",
        source,
      ),
    },
    body: content,
  };
}
