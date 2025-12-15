import Pagination from "../ui/Pagination";
import BlogCard from "./BlogCard";
import BlogCardSkeleton from "./BlogCardSkeleton";
import BlogCategoryTabs from "./BlogCategoryTabs";
import { useSelector } from "react-redux";

export default function BlogList({
  blogs,
  view,
  onPageChange,
  currentPage,
  totalPages,
  loading,
}: {
  blogs: any;
  view: string;
  onPageChange: (page: number) => void;
  currentPage: number;
  totalPages: number;
  loading: boolean;
}) {
  const { total } = useSelector((state: any) => state.blog);

  return (
    <section className="col-span-9 w-full">
      {blogs.length > 0 ? (
        <div className="border-r pr-10">
          {/* category tabs */}
          <BlogCategoryTabs />
          <div className="mt-3">
            <div
              className={`transition-all duration-300 ease-in-out
            ${
              view === "grid"
                ? "grid grid-cols-1 md:grid-cols-3 gap-5"
                : "flex flex-col gap-4"
            }`}
            >
              {loading
                ? [...Array(9)].map((_, i) => (
                    <BlogCardSkeleton key={i} view={view} />
                  ))
                : blogs.map((blog: any) => (
                    <BlogCard key={blog.id} blog={blog} view={view} />
                  ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-screen flex items-start justify-center">
          <p className="text-lg text-slate-400">No blog found</p>
        </div>
      )}
      <div className="my-12 flex items-center justify-between">
        <span className="text-sm text-slate-400 font-medium">
          Showing {blogs.length} of {total} Blogs
        </span>

        {/* pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
    </section>
  );
}
