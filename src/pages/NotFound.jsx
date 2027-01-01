import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="w-full pt-24 bg-white">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <div className="mx-auto mb-8 w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
          <Compass className="w-8 h-8" />
        </div>
        <p className="text-sm font-bold tracking-[0.2em] uppercase text-blue-600 mb-4">
          Error 404
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
          Page not found
        </h1>
        <p className="text-lg text-slate-600 mb-10">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </section>
    </div>
  );
}
