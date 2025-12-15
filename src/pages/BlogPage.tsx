import { useEffect, useState } from "react";
import BlogHero from "../components/blog/BlogHero";
import BlogList from "../components/blog/BlogList";
import BlogToolbar from "../components/blog/BlogToolbar";
import BlogSidebar from "../components/blog/BlogSidebar";
import {
  getBlogs,
  getBlogsByTag,
  getTagsBlogList,
  searchBlogs,
} from "../services/blog.service";
import { useDispatch, useSelector } from "react-redux";
import { setBlogs, setTags } from "../redux/blogs/blogSlice";
import type { RootState } from "../redux";
import { useDebounce } from "../hooks/useDebounce";

export default function BlogPage() {
  const [view, setView] = useState("grid");
  const dispatch = useDispatch();
  const { items, tags } = useSelector((state: RootState) => state.blog);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const limit = 9;
  const debouncedSearchQuery = useDebounce(searchQuery, 1000);
  const [selectedTag, setSelectedTag] = useState("");

  console.log(tags);

  useEffect(() => {
    const getAllBlogs = async () => {
      setLoading(true);
      try {
        let data;

        if (debouncedSearchQuery.trim()) {
          // search
          data = await searchBlogs(debouncedSearchQuery);

          dispatch(
            setBlogs({
              items: data.posts,
              total: data.total,
              page: 1,
            })
          );

          setTotalPages(1);
        } else if (selectedTag) {
          // 🏷 filter by tag
          data = await getBlogsByTag(selectedTag);

          dispatch(
            setBlogs({
              items: data.posts,
              total: data.posts.length,
              page: 1,
            })
          );

          setTotalPages(1);
        } else {
          // pagination
          const skip = (currentPage - 1) * limit;
          data = await getBlogs(limit, skip);

          dispatch(
            setBlogs({
              items: data.posts,
              total: data.total,
              page: currentPage,
            })
          );

          setTotalPages(Math.ceil(data.total / limit));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getAllBlogs();
  }, [currentPage, debouncedSearchQuery, selectedTag, dispatch]);

  useEffect(() => {
    // loading when user typing
    if (searchQuery.trim()) {
      setLoading(true);
    }
  }, [searchQuery]);

  useEffect(() => {
    const getAllTags = async () => {
      try {
        const data = await getTagsBlogList();

        const uniqueTags = Array.from(new Set(data as string[]));

        dispatch(setTags(uniqueTags.slice(0, 5)));
      } catch (error) {
        console.log(error);
      }
    };

    getAllTags();
  }, [dispatch]);

  return (
    <div className="outfit min-h-screen w-full">
      <BlogHero />
      <BlogToolbar
        view={view}
        setView={setView}
        onSearch={(query) => {
          setSearchQuery(query);
          setCurrentPage(1);
        }}
      />
      <div className="grid grid-cols-12 gap-5 max-w-325 mx-auto">
        <BlogList
          loading={loading}
          blogs={items}
          view={view}
          onPageChange={setCurrentPage}
          currentPage={currentPage}
          totalPages={totalPages}
        />
        <aside className="col-span-3">
          <BlogSidebar
            tags={tags!}
            selectedTag={selectedTag}
            onTagClick={(tag: string) => {
              setSelectedTag(tag);
              setSearchQuery("");
              setCurrentPage(1);
            }}
          />
        </aside>
      </div>
    </div>
  );
}
