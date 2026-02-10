import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
      <div className="max-w-5xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Your Analyser
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-blue-100 transition">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-100 transition">
              About
            </Link>
            <Link href="/consulting" className="hover:text-blue-100 transition">
              Consulting
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
