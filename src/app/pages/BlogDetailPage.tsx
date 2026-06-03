import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Twitter, Linkedin, Link2, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeHighlight from 'rehype-highlight';
import { loadBlogPost, BlogPost } from '../utils/blogLoader';

export function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) {
      loadBlogPost(id).then((loadedPost) => {
        setPost(loadedPost);
        setLoading(false);
      });
    }
  }, [id]);

  const handleShare = async (platform: 'twitter' | 'linkedin' | 'copy') => {
    const url = window.location.href;
    const text = post ? post.title : '';

    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'copy') {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
        <p className="text-muted-foreground">Loading article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
        <p className="text-muted-foreground">Article not found.</p>
      </div>
    );
  }

  return (
    <article className="max-w-[800px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-primary hover:underline mb-6 sm:mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Blog
      </Link>

      <div className="mb-6 sm:mb-8">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 text-xs sm:text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">
              {new Date(post.publishedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="sm:hidden">
              {new Date(post.publishedDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
            {post.readingTime}
          </div>
          <span className="px-2 py-0.5 sm:py-1 bg-primary/10 text-primary text-xs rounded">
            {post.category}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold mb-3 sm:mb-4 text-foreground leading-tight">
          {post.title}
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
          {post.summary}
        </p>

        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 px-2 sm:px-3 py-1 bg-muted text-muted-foreground text-xs sm:text-sm rounded"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-border">
          <span className="text-sm text-muted-foreground flex items-center gap-1">
            <Share2 className="w-4 h-4" />
            Share:
          </span>
          <button
            onClick={() => handleShare('twitter')}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Share on Twitter"
          >
            <Twitter className="w-4 h-4 text-muted-foreground hover:text-foreground" />
          </button>
          <button
            onClick={() => handleShare('linkedin')}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Share on LinkedIn"
          >
            <Linkedin className="w-4 h-4 text-muted-foreground hover:text-foreground" />
          </button>
          <button
            onClick={() => handleShare('copy')}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Copy link"
          >
            {copied ? (
              <Check className="w-4 h-4 text-primary" />
            ) : (
              <Link2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            )}
          </button>
        </div>
      </div>

      <div className="prose prose-lg max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypeHighlight]}
          components={{
            h1: ({ children }) => (
              <h1 className="text-2xl sm:text-3xl font-semibold mt-8 mb-4 text-foreground">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-xl sm:text-2xl font-semibold mt-8 mb-4 text-foreground">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-lg sm:text-xl font-semibold mt-6 mb-3 text-foreground">{children}</h3>
            ),
            p: ({ children }) => (
              <p className="text-sm sm:text-base text-foreground leading-relaxed mb-4">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc list-inside mb-4 text-foreground space-y-2 text-sm sm:text-base">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-inside mb-4 text-foreground space-y-2 text-sm sm:text-base">{children}</ol>
            ),
            li: ({ children }) => <li className="text-foreground">{children}</li>,
            code: ({ inline, children, ...props }: any) =>
              inline ? (
                <code className="px-1.5 py-0.5 bg-muted text-primary rounded text-xs sm:text-sm font-mono" {...props}>
                  {children}
                </code>
              ) : (
                <code className="block p-3 sm:p-4 bg-muted rounded-lg overflow-x-auto text-xs sm:text-sm font-mono mb-4" {...props}>
                  {children}
                </code>
              ),
            pre: ({ children }) => (
              <pre className="bg-muted p-3 sm:p-4 rounded-lg overflow-x-auto mb-4 -mx-4 sm:mx-0">{children}</pre>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground mb-4 text-sm sm:text-base">
                {children}
              </blockquote>
            ),
            a: ({ children, href }) => (
              <a href={href} className="text-primary hover:underline break-words" target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-foreground">{children}</strong>
            ),
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
      </div>
    </article>
  );
}
