import { Link } from "react-router-dom";
import Button from "../ui/Button";

export default function BlogCard({ blog, view }: { blog: any; view: string }) {
  const maxDescriptionLength = 60;
  const maxTitleLength = 40;

  return (
    <Link
      to={"#"}
      className={`transition-all duration-300 ease-in-out
        transform ${view === "list" && "flex gap-4"}`}
    >
      <img
        src="/assets/card-img.png"
        className={view === "list" ? "w-64 h-auto" : "w-full h-48"}
      />
      <div className="flex flex-col gap-2">
        <div
          className={`flex items-center gap-2 ${
            view === "grid" && "pt-4"
          } px-2`}
        >
          <div className="w-5 h-5 rounded-full overflow-hidden">
            <img
              src="/assets/card-img.png"
              alt="author"
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
          <span className="text-xs">Jerome Polin</span>
        </div>
        <h3 className="px-2 font-bold">
          {blog.title.slice(0, maxTitleLength)}...
        </h3>
        <p className="px-2 text-sm font-normal">
          {blog.body.slice(0, maxDescriptionLength)}
          ...
        </p>
        {/*  footer */}
        <div className="px-2 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <img
              src="/assets/icons/calendar.svg"
              alt="calendar-icon"
              className="w-4 h-4"
            />
            <span className="text-xs text-slate-500">Jun 15, 08:30:04</span>
          </div>
          <Button classname="flex items-center gap-2">
            <img
              src="/assets/icons/like.svg"
              alt="like-icon"
              className="w-4 h-4"
            />
            <span className="text-xs text-slate-500">
              {blog.reactions.likes}
            </span>
          </Button>
          <Button classname="flex items-center gap-2">
            <img
              src="/assets/icons/chat.svg"
              alt="chat-icon"
              className="w-4 h-4"
            />
            <span className="text-xs text-slate-500">23</span>
          </Button>
          <Button classname="flex items-center gap-2">
            <img
              src="/assets/icons/save.svg"
              alt="save-icon"
              className="w-4 h-4"
            />
          </Button>
          <Button classname="flex items-center gap-2">
            <img
              src="/assets/icons/dot.svg"
              alt="dot-icon"
              className="w-4 h-4"
            />
          </Button>
        </div>
      </div>
    </Link>
  );
}
