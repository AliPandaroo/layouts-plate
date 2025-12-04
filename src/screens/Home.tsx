import Link from 'next/link';

export default function HomeScreen() {
  return (
    <div className="from-primary-50 to-secondary-50 flex min-h-screen items-center justify-center bg-linear-to-br p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-primary-900 mb-4 text-5xl font-bold">Layouts Plate</h1>
        <p className="mb-8 text-xl text-gray-700">
          A collection of beautiful and responsive layout components.
        </p>
        <div className="flex gap-4">
          <Link
            href="/demo"
            className="bg-primary-600 hover:bg-primary-700 rounded-lg px-6 py-3 text-white transition-colors"
          >
            View Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
