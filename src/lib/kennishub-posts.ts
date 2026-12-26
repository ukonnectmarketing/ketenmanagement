import { createServerFn } from "@tanstack/react-start";
import { readKennishubPosts } from "./kennishub-cache";

export const getKennishubPosts = createServerFn({ method: "GET" }).handler(() =>
  readKennishubPosts(),
);
