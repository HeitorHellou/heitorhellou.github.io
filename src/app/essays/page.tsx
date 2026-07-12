import type { Metadata } from "next";
import { PostList } from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Essays",
  description: "Essays on many topics.",
};

export default function EssaysPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold tracking-tight">Essays</h1>
      <PostList domain="essays" posts={getAllPosts("essays")} />
    </div>
  );
}
