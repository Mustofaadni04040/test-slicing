import { Link } from "react-router-dom";
import Button from "../ui/Button";
import TagItem from "../ui/TagItem";

const recentSavedBlogs = [
  {
    id: 1,
    author: {
      name: "Jerome Polin",
      avatar: "/assets/card-img.png",
    },
    title: "You are Using ChatGPT Wrong!-#1 Mistake 99% of Users Make",
    date: "Jun 15, 08:30:04",
    likes: 346,
    comments: 23,
  },
  {
    id: 2,
    author: {
      name: "Kristin Watson",
      avatar: "/assets/card-img.png",
    },
    title: "BlackBerry failed because it was stubborn. Apple could be next.",
    date: "Jun 15, 08:30:04",
    likes: 346,
    comments: 23,
  },
];

export default function BlogSidebar({
  title = "Recommend Tags",
  tags,
  selectedTag,
  onTagClick,
}: {
  title?: string;
  tags: string[];
  selectedTag?: string;
  onTagClick: (tag: string) => void;
}) {
  return (
    <section>
      <div className="flex flex-col gap-5">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          {/* recommend tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <TagItem
                key={tag}
                label={tag}
                isActive={selectedTag === tag}
                onClick={() => onTagClick(tag)}
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            Recently Saved
          </h3>
          {/* recently saved */}
          {recentSavedBlogs.map(
            (post: {
              id: number;
              author: { name: string; avatar: string };
              title: string;
              date: string;
              likes: number;
              comments: number;
            }) => (
              <Link
                to={"#"}
                key={post.id}
                className={`flex flex-col gap-2 my-5 border-b border-slate-200 last:border-b-0 pb-5 last:pb-0`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full overflow-hidden">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs">{post.author.name}</span>
                </div>

                <p className="font-bold text-[15px]">{post.title}</p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <img
                      src="/assets/icons/calendar.svg"
                      alt="calendar"
                      className="w-4 h-4"
                    />
                    <span className="text-xs text-slate-500">{post.date}</span>
                  </div>

                  <Button classname="flex items-center gap-2">
                    <img
                      src="/assets/icons/like.svg"
                      alt="like"
                      className="w-4 h-4"
                    />
                    <span className="text-xs text-slate-500">{post.likes}</span>
                  </Button>

                  <Button classname="flex items-center gap-2">
                    <img
                      src="/assets/icons/chat.svg"
                      alt="chat"
                      className="w-4 h-4"
                    />
                    <span className="text-xs text-slate-500">
                      {post.comments}
                    </span>
                  </Button>
                </div>
              </Link>
            )
          )}
        </div>
      </div>

      <Button classname="w-full flex items-center justify-center gap-2 py-1 border rounded text-sm font-medium hover:bg-slate-50 duration-300">
        See all <img src="/assets/icons/arrow-top.svg" alt="arrow-top-icon" />
      </Button>
    </section>
  );
}
