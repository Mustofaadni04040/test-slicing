import Button from "../ui/Button";

export default function BlogHero() {
  return (
    <div className="bg-[#FAFBFC]">
      <div className="max-w-325 mx-auto flex items-center justify-between">
        <div className="py-9 max-w-125 flex flex-col gap-4">
          <h2 className="font-bold text-2xl">Read Blogs</h2>
          <p className="font-normal text-[16px]">
            Displays information, visualizations, graphics and text with a
            display that is more interesting to explore.
          </p>
          <Button classname="w-fit bg-black py-2 px-3 text-sm text-white rounded-md shadow">
            Write Blog
          </Button>
        </div>

        <div className="w-78.75 h-60">
          <img
            src="/assets/illustration_1.svg"
            alt="ilustration"
            className="w-full h-full object-fill"
          />
        </div>
      </div>
    </div>
  );
}
