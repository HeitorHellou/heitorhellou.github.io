import type { Metadata } from "next";
import { PostList } from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Projects",
  description: "Posts about projects I am working on or have built.",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <PostList domain="projects" posts={getAllPosts("projects")} />
    </div>
  );
}
