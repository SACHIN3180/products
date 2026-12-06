
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-6">

      <div className="w-full max-w-lg text-center">

        <h1 className="text-8xl font-extrabold tracking-tight text-blue-600 md:text-9xl">
          404
        </h1>

        <div className="mt-4 text-6xl">
          🔍
        </div>

        <h2 className="mt-6 text-3xl font-bold text-slate-900">
          Page Not Found
        </h2>

        <p className="mt-4 leading-7 text-slate-500">
          Sorry! The page you are looking for doesn't exist
          or may have been moved.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/"
            className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            ← Back to Home
          </Link>
        </div>

      </div>

    </div>
  );
}

export default NotFound;
