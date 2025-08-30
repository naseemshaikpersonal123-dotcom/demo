import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Upload, Link2, BookOpen, Plus } from "lucide-react";

const HomePage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [links, setLinks] = useState<{ title: string; url: string }[]>([]);
  const [blogs, setBlogs] = useState<{ title: string; description: string }[]>([]);
  const navigate = useNavigate();

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files)]);
    }
  };

  const [linkTitle, setLinkTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const addLink = () => {
    if (linkTitle && linkUrl) {
      setLinks([...links, { title: linkTitle, url: linkUrl }]);
      setLinkTitle("");
      setLinkUrl("");
    }
  };

  const [blogTitle, setBlogTitle] = useState("");
  const [blogDesc, setBlogDesc] = useState("");
  const addBlog = () => {
    if (blogTitle && blogDesc) {
      setBlogs([...blogs, { title: blogTitle, description: blogDesc }]);
      setBlogTitle("");
      setBlogDesc("");
    }
  };

  const generateLearningPath = () => {
    const steps: any[] = [];

    if (files.length > 0) steps.push({ id: "f", title: "Review Files", description: `${files.length} file(s) uploaded.` });
    if (links.length > 0) steps.push({ id: "l", title: "Check Resources", description: `${links.length} links saved.` });
    if (blogs.length > 0) steps.push({ id: "b", title: "Read Blogs", description: `${blogs.length} blogs created.` });

    steps.push({ id: "quiz", title: "Take Quizzes", description: "AI will generate quizzes based on your inputs." });
    steps.push({ id: "journey", title: "Complete Learning Path", description: "Track progress step by step." });

    localStorage.setItem("learningPath", JSON.stringify(steps));
    navigate("/Learningpath");
  };

  return (
    <div className="min-h-screen bg-muted p-10">
      <h1 className="text-4xl font-bold mb-8 text-center"> Personal Learning Hub</h1>

      <Tabs defaultValue="files" className="max-w-3xl mx-auto">
        <TabsList className="grid grid-cols-3 w-full mb-6">
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="links">Links</TabsTrigger>
          <TabsTrigger value="blogs">Blogs</TabsTrigger>
        </TabsList>

        {/* Files */}
        <TabsContent value="files">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><Upload className="w-5 h-5 mr-2"/> Upload Files</h2>
            <Input type="file" multiple onChange={handleFileInput} />
            <ul className="mt-4 text-sm space-y-1">
              {files.map((f, i) => <li key={i}>{f.name}</li>)}
            </ul>
          </Card>
        </TabsContent>

        {/* Links */}
        <TabsContent value="links">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><Link2 className="w-5 h-5 mr-2"/> Add Links</h2>
            <div className="flex gap-2 mb-4">
              <Input placeholder="Title" value={linkTitle} onChange={(e) => setLinkTitle(e.target.value)} />
              <Input placeholder="URL" value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} />
              <Button onClick={addLink}><Plus className="w-4 h-4"/></Button>
            </div>
            <ul className="space-y-2">
              {links.map((l, i) => (
                <li key={i}>
                  <a href={l.url} target="_blank" className="text-primary underline">{l.title}</a>
                </li>
              ))}
            </ul>
          </Card>
        </TabsContent>

        {/* Blogs */}
        <TabsContent value="blogs">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><BookOpen className="w-5 h-5 mr-2"/> Add Blogs</h2>
            <Input placeholder="Title" value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} className="mb-2" />
            <Textarea placeholder="Description" value={blogDesc} onChange={(e) => setBlogDesc(e.target.value)} className="mb-2" />
            <Button onClick={addBlog}><Plus className="w-4 h-4 mr-1"/>Add</Button>
            <ul className="mt-4 space-y-2">
              {blogs.map((b, i) => (
                <li key={i}>
                  <strong>{b.title}</strong> — {b.description}
                </li>
              ))}
            </ul>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="text-center mt-10">
        <Button size="lg" onClick={generateLearningPath}>
           Generate Learning Path
        </Button>
      </div>
    </div>
  );
};

export default HomePage;
