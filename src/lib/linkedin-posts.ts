import { createServerFn } from "@tanstack/react-start";
import { readLinkedInPosts } from "./linkedin-cache";

export const getLinkedInPosts = createServerFn({ method: "GET" }).handler(() =>
  readLinkedInPosts(),
);
