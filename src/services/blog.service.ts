export async function getBlogs(limit = 9, skip = 0) {
  const res = await fetch(
    `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`
  );
  return res.json();
}

export async function searchBlogs(q: string) {
  const res = await fetch(`https://dummyjson.com/posts/search?q=${q}`);
  return res.json();
}

export async function getBlogsByTag(tag: string) {
  const res = await fetch(`https://dummyjson.com/posts/tag/${tag}`);
  return res.json();
}

export async function getTagsBlogList() {
  const res = await fetch(`https://dummyjson.com/posts/tag-list`);
  return res.json();
}
