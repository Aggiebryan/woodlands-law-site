import { Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { origin } from "@/components/StructuredData";
import { blogText } from "@/lib/blog-text";
import ShareButtons from "./ShareButtons";
import { articleProse } from "@/lib/article-prose";
import { WordPressPost } from "@/services/wordPressService";

interface BlogPostContentProps {
  post: WordPressPost;
  formatDate: (dateString: string) => string;
}

const BlogPostContent = ({ post, formatDate }: BlogPostContentProps) => {
  return (
    <div className="lg:w-2/3">
      {post._embedded?.["wp:featuredmedia"]?.[0]?.source_url && (
        <div className="mb-8">
          <img 
            src={post._embedded["wp:featuredmedia"][0].source_url}
            alt={post._embedded["wp:featuredmedia"][0].alt_text || post.title.rendered}
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
      )}
      
      <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
        <Calendar size={16} className="text-law-gold" />
        <span>{formatDate(post.date)}</span>
        {post._embedded?.author?.[0] && (
          <>
            <span className="mx-2">•</span>
            <span>By {post._embedded.author[0].name}</span>
          </>
        )}
      </div>
      
      <div 
        className={articleProse}
        dangerouslySetInnerHTML={{ __html: (post.content?.rendered || '')
          .replace(/(<\/?h)1(?=[\s>])/gi, (_, prefix) => prefix + '2')
          .replace(/href="https:\/\/woodlands\.law\/(estate-planning|personal-injury)\/?"/g, 'href="/practice-areas/$1"') }}
      />
      
      {/* Category tags */}
      {post.category_names && post.category_names.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {post.category_names.map((category, index) => (
            <span key={index} className="bg-law-gray-light px-3 py-1 rounded-full text-sm text-gray-700">
              {category}
            </span>
          ))}
        </div>
      )}
      
      <ShareButtons url={`${origin}/wp/${post.slug}`} title={blogText(post.title.rendered)} />

      <div className="mt-8 border-t border-gray-200 pt-8">
        <Link 
          to="/news-events" 
          className="inline-flex items-center text-law-purple hover:text-law-gold transition-colors"
        >
          ← Back to All Posts
        </Link>
      </div>
    </div>
  );
};

export default BlogPostContent;
