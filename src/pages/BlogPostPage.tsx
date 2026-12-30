
import { useState, useEffect } from "react";
import { useInitialPosts } from '@/components/blog/BlogDataContext';
import { blogText as stripHtml } from '@/lib/blog-text';
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { origin, personId } from "@/components/StructuredData";
import ServicesPageHeader from "@/components/ServicesPageHeader";
import BlogPostLoading from "@/components/blog/BlogPostLoading";
import BlogPostError from "@/components/blog/BlogPostError";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import { fetchPostBySlug, fetchRelatedPosts, type WordPressPost } from "@/services/wordPressService";

const staffIds: Record<string, string> = { "Gwendolyn Rees": "gwendolyn-rees", "Bryan Holman": "bryan-holman", "Bonny Creed": "bonny-creed", "Bonny M. Creed": "bonny-creed", "Julie Dunlap": "julie-dunlap", "Courtney Fields": "courtney-fields" };

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const initialPosts = useInitialPosts();
  const initialPost = initialPosts.find(p => p.slug === slug) ?? null;
  const [post, setPost] = useState<WordPressPost | null>(initialPost);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<WordPressPost[]>(initialPosts.filter(p => p.id !== initialPost?.id && p.categories.some(c => initialPost?.categories.includes(c))).slice(0, 3));

  useEffect(() => {
    window.scrollTo(0, 0);
    loadPost();
  }, [slug]);

  const loadPost = async () => {
    if (!slug) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const post = await fetchPostBySlug(slug);
      setPost(post);
      
      // Fetch related posts if there are categories
      if (post.categories.length > 0) {
        const related = await fetchRelatedPosts(post.categories[0], post.id);
        setRelatedPosts(related);
      }
    } catch (err) {
      console.error("Error fetching post:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch post");
    } finally {
      setLoading(false);
    }
  };

  // Function to format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return <BlogPostLoading />;
  }

  if (error || !post) {
    return <BlogPostError error={error} />;
  }

  // Strip HTML tags for meta description
  const metaDescription = stripHtml(post.excerpt.rendered).slice(0, 160);
  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const author = post._embedded?.author?.[0]?.name;
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: stripHtml(post.title.rendered),
    description: metaDescription,
    datePublished: post.date.slice(0, 10),
    mainEntityOfPage: `${origin}/wp/${slug}`,
    image: featuredImage && new URL(featuredImage, origin).href,
    author: author && { "@type": "Person", name: author, ...(staffIds[author] && { "@id": personId(staffIds[author]), url: `${origin}/team/${staffIds[author]}/` }) },
    publisher: { "@id": `${origin}/#firm` },
  };

  return (
    <div className="pt-20 font-serif">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(article).replace(/</g, "\\u003c")}</script>
        <title>{stripHtml(post.title.rendered)} | Woodlands Law Blog</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={stripHtml(post.title.rendered)} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://woodlands.law/wp/${slug}`} />
        {featuredImage && <meta property="og:image" content={featuredImage} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={stripHtml(post.title.rendered)} />
        <meta name="twitter:description" content={metaDescription} />
        <link rel="canonical" href={`https://woodlands.law/wp/${slug}`} />
      </Helmet>
      <ServicesPageHeader
        title={stripHtml(post.title.rendered)}
        description={post.category_names?.[0] || "Blog"}
      />
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <BlogPostContent post={post} formatDate={formatDate} />
          <BlogPostSidebar relatedPosts={relatedPosts} formatDate={formatDate} />
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
