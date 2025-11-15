import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">
          Welcome to Fundin Bharat
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Your trusted investment platform
        </p>
        <Link
          href="/contact"
          className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}
