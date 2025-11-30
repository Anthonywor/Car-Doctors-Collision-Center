import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { X, Plus } from "lucide-react";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [aboutContent, setAboutContent] = useState("");
  const [editingPost, setEditingPost] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("carDoctorsData");
    if (stored) {
      const data = JSON.parse(stored);
      setBlogPosts(data.blogPosts || []);
      setAboutContent(data.aboutContent || "");
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    if (password === "cardoctors123") {
      setIsAuthenticated(true);
      setPassword("");
    } else {
      alert("Incorrect password");
    }
  };

  const saveBlogPost = () => {
    if (!editingPost.title || !editingPost.excerpt) {
      alert("Please fill in all fields");
      return;
    }
    let updated;
    if (editingPost.id) {
      updated = blogPosts.map(p => p.id === editingPost.id ? editingPost : p);
    } else {
      updated = [...blogPosts, { ...editingPost, id: Date.now() }];
    }
    setBlogPosts(updated);
    saveToStorage(updated, aboutContent);
    setEditingPost(null);
  };

  const deleteBlogPost = (id: number) => {
    const updated = blogPosts.filter(p => p.id !== id);
    setBlogPosts(updated);
    saveToStorage(updated, aboutContent);
  };

  const saveAboutContent = () => {
    saveToStorage(blogPosts, aboutContent);
    alert("About page updated!");
  };

  const saveToStorage = (posts: any[], about: string) => {
    localStorage.setItem("carDoctorsData", JSON.stringify({
      blogPosts: posts,
      aboutContent: about
    }));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 w-full max-w-md">
          <h1 className="font-heading font-bold text-2xl mb-6">Admin Login</h1>
          <Input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleLogin()}
            data-testid="input-admin-password"
          />
          <Button onClick={handleLogin} className="w-full mt-4" data-testid="button-admin-login">
            Login
          </Button>
          <p className="text-sm text-muted-foreground mt-4 text-center">
            (Default password: cardoctors123)
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading font-bold text-3xl">Admin Panel</h1>
          <Button variant="outline" onClick={() => setIsAuthenticated(false)} data-testid="button-admin-logout">
            Logout
          </Button>
        </div>

        {/* Blog Section */}
        <Card className="p-6 mb-8">
          <h2 className="font-heading font-bold text-2xl mb-4">Blog Posts</h2>
          <div className="space-y-4">
            {blogPosts.map((post) => (
              <div key={post.id} className="flex items-start justify-between p-4 border rounded-lg" data-testid={`card-blog-admin-${post.id}`}>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{post.title}</h3>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setEditingPost(post)} data-testid={`button-edit-post-${post.id}`}>
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => deleteBlogPost(post.id)} data-testid={`button-delete-post-${post.id}`}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {editingPost && (
            <Card className="p-4 mt-6 bg-muted">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold">Edit Post</h3>
                <Button size="icon" variant="ghost" onClick={() => setEditingPost(null)} data-testid="button-close-edit">
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <Input
                placeholder="Title"
                value={editingPost.title}
                onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                className="mb-3"
                data-testid="input-post-title"
              />
              <Textarea
                placeholder="Excerpt"
                value={editingPost.excerpt}
                onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                className="mb-3"
                data-testid="input-post-excerpt"
              />
              <Input
                placeholder="Date (e.g., November 30, 2024)"
                value={editingPost.date}
                onChange={(e) => setEditingPost({ ...editingPost, date: e.target.value })}
                className="mb-3"
                data-testid="input-post-date"
              />
              <Input
                placeholder="Category"
                value={editingPost.category}
                onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                className="mb-3"
                data-testid="input-post-category"
              />
              <Button onClick={saveBlogPost} className="w-full" data-testid="button-save-post">
                Save Post
              </Button>
            </Card>
          )}

          <Button onClick={() => setEditingPost({ title: "", excerpt: "", date: "", category: "", slug: "" })} className="w-full mt-4" data-testid="button-new-post">
            <Plus className="w-4 h-4 mr-2" />
            Add New Post
          </Button>
        </Card>

        {/* About Section */}
        <Card className="p-6">
          <h2 className="font-heading font-bold text-2xl mb-4">About Page</h2>
          <Textarea
            placeholder="About page content"
            value={aboutContent}
            onChange={(e) => setAboutContent(e.target.value)}
            className="h-48 mb-4"
            data-testid="textarea-about-content"
          />
          <Button onClick={saveAboutContent} className="w-full" data-testid="button-save-about">
            Save About Content
          </Button>
        </Card>

        <Link href="/" className="block mt-8 text-center text-primary hover-elevate">
          Back to Website
        </Link>
      </div>
    </div>
  );
}
