import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen py-2">
      <section className="text-center py-20">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to Kinder Bubbe</h1>
          <p className="text-xl text-gray-600 mb-8">Experience the taste of happiness with our bubble tea, cheesecakes, and Japanese pancakes.</p>

          {/* Placeholder for animated turtle mascot */}
          <div className="relative w-64 h-64 mx-auto mb-8">
            <div className="absolute inset-0 bg-light-turquoise rounded-full animate-pulse"></div>
            <p className="relative z-10 flex items-center justify-center h-full text-lg text-white">
              [Animated Turtle Here]
            </p>
          </div>

          <Link href="/menu" className="bg-light-purple text-white px-8 py-3 rounded-full font-semibold hover:bg-opacity-80 transition duration-300">
            View Our Menu
          </Link>
        </div>
      </section>

      <section className="py-20 bg-light-sand w-full">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">What is Kinder Bubbe?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kinder Bubbe is a place where you can enjoy the most delicious and refreshing treats in a cozy and friendly atmosphere. We are inspired by the sea and the beach, and we want to share our passion for quality and creativity with you.
          </p>
        </div>
      </section>
    </main>
  );
}
