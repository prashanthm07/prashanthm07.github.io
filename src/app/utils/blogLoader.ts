export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishedDate: string;
  readingTime: string;
  tags: string[];
  category: string;
}

// Import all markdown files
const blogModules = import.meta.glob('/src/content/blogs/*.md', {
  query: '?raw',
  import: 'default'
});

function parseFrontmatter(markdown: string): { metadata: any; content: string } {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = markdown.match(frontmatterRegex);

  if (!match) {
    return { metadata: {}, content: markdown };
  }

  const frontmatter = match[1];
  const content = match[2];

  const metadata: any = {};
  frontmatter.split('\n').forEach((line) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();

      if (key === 'tags') {
        metadata[key] = value.split(',').map(tag => tag.trim());
      } else {
        metadata[key] = value;
      }
    }
  });

  return { metadata, content };
}

export async function loadBlogPosts(): Promise<BlogPost[]> {
  const posts: BlogPost[] = [];

  for (const path in blogModules) {
    const markdown = await blogModules[path]() as string;
    const { metadata, content } = parseFrontmatter(markdown);

    const filename = path.split('/').pop()?.replace('.md', '') || '';

    posts.push({
      id: filename,
      title: metadata.title || 'Untitled',
      summary: metadata.summary || '',
      content: content,
      publishedDate: metadata.publishedDate || '',
      readingTime: metadata.readingTime || '',
      tags: metadata.tags || [],
      category: metadata.category || 'Uncategorized',
    });
  }

  return posts.sort((a, b) =>
    new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );
}

export async function loadBlogPost(id: string): Promise<BlogPost | null> {
  const posts = await loadBlogPosts();
  return posts.find(post => post.id === id) || null;
}
