"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(0deg, transparent 24%, rgba(255,255,255,.1) 25%, rgba(255,255,255,.1) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.1) 75%, rgba(255,255,255,.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255,255,255,.1) 25%, rgba(255,255,255,.1) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.1) 75%, rgba(255,255,255,.1) 76%, transparent 77%, transparent)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        {/* Animated 404 number */}
        <div className="mb-8">
          <h1
            className="text-9xl md:text-[140px] font-bold mb-4 tracking-tight"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #666666 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            404
          </h1>

          {/* Glowing accent line */}
          <div
            className="h-1 w-24 mx-auto mb-8 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #3b82f6 50%, transparent 100%)",
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)",
            }}
          />
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-4 leading-tight">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-lg mb-12 max-w-md mx-auto leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Don&apos;t worry, we&apos;ll help you find your way back home.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/"
            className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105"
          >
            Go Home
          </Link>
          <Link
            href="#"
            onClick={() => window.history.back()}
            className="px-8 py-3 border border-gray-600 text-white font-semibold rounded-lg hover:border-white hover:bg-white/5 transition-all duration-300"
          >
            Go Back
          </Link>
        </div>

        {/* Helpful links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-8 border-t border-gray-800">
          <Link
            href="/"
            className="p-4 rounded-lg border border-gray-800 hover:border-gray-600 hover:bg-gray-900/50 transition-all duration-300"
          >
            <div className="text-gray-400 text-sm mb-2">Explore</div>
            <div className="text-white font-semibold">Home Page</div>
          </Link>
          <Link
            href="/"
            className="p-4 rounded-lg border border-gray-800 hover:border-gray-600 hover:bg-gray-900/50 transition-all duration-300"
          >
            <div className="text-gray-400 text-sm mb-2">Need Help?</div>
            <div className="text-white font-semibold">Contact Support</div>
          </Link>
        </div>
      </div>

      {/* Decorative elements */}
      <div
        className="absolute top-10 right-10 w-32 h-32 opacity-10"
        style={{
          background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-20 left-10 w-40 h-40 opacity-10"
        style={{
          background: "radial-gradient(circle, #1e40af 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(40px)",
        }}
      />
    </main>
  );
}
