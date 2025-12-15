import type React from "react";
import Button from "../ui/Button";

export default function AuthLayout({
  type,
  children,
  onSubmit,
  loading,
}: {
  type: string;
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}) {
  return (
    <div className="lexend min-h-screen w-full flex flex-col items-center justify-center">
      <div className="min-w-100">
        <div className="flex flex-col gap-2 mb-5">
          <h2 className="text-center text-xl font-semibold">Selamat Datang</h2>
          <p className="text-center text-sm text-gray-500">
            Silahkan {type} untuk melanjutkan
          </p>
        </div>

        <div className="border border-slate-200 p-8 rounded-md">
          <form className="space-y-4" onSubmit={onSubmit}>
            {children}
            <a
              href="#"
              className="block w-full text-right text-primary font-semibold text-sm"
            >
              Forgot Password
            </a>

            <div className="flex flex-col gap-3">
              <Button
                type="submit"
                classname="w-full bg-primary hover:bg-primary/90 transition rounded-md text-white py-2 shadow disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? "Loading..." : type}
              </Button>
              <span className="text-sm text-[#858585] text-center">Or</span>
              <Button classname="flex items-center justify-center gap-2 w-full bg-white hover:bg-slate-100 border border-slate-200 transition rounded-md text-slate-900 font-semibold text-sm py-2 shadow">
                <img
                  src="/assets/icons/google.svg"
                  className="w-5 h-5"
                  alt="google-icon"
                />
                Masuk dengan Google
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
