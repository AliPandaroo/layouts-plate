import Link from 'next/link';

export default function DemoScreen() {
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <Link href="/" className="text-primary-600 hover:text-primary-700 underline">
            ← Back to Home
          </Link>
        </div>
        <h1 className="mb-6 text-4xl font-bold text-gray-900">Demo Page</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-primary-50 border-primary-200 rounded-lg border p-6">
            <h2 className="text-primary-900 mb-2 text-xl font-semibold">Card 1</h2>
            <p className="text-gray-700">This is a demo card component.</p>
          </div>
          <div className="bg-secondary-50 border-secondary-200 rounded-lg border p-6">
            <h2 className="text-secondary-900 mb-2 text-xl font-semibold">Card 2</h2>
            <p className="text-gray-700">Another demo card component.</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Card 3</h2>
            <p className="text-gray-700">Yet another demo card component.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
