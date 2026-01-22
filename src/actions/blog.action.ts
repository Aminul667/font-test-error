"use server";

import { blogService } from "@/serrvices/blog.service";

export const getBlogs = async () => {
  return await blogService.getBlogPosts();
};
