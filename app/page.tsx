import Image from 'next/image';
import Link from 'next/link';
import ProductSlider from '@/components/ProductSlider';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 py-20 text-white">
        {/* Animated Background Elements (Placeholder) */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-soft-pink/50 rounded-full animate-pulse blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-light-turquoise/50 rounded-full animate-pulse blur-xl"></div>

        <div className="z-10 bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20">
          {/* Animated Turtle Mascot Placeholder */}
          <div className="relative w-48 h-48 mx-auto mb-6">
            <div className="absolute inset-0 bg-mint-green rounded-full animate-bounce"></div>
            <p className="relative z-10 flex items-center justify-center h-full text-lg text-gray-800 font-bold">
              [Waving Turtle Here]
            </p>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            A Splash of Joy in Every Sip
          </h1>
          <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
            Discover a world of flavor with our handcrafted bubble teas, cheesecakes, and fluffy pancakes.
          </p>
          <Link href="/menu" className="bg-light-purple text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition duration-300 shadow-kinder-glow">
            Explore Our Menu
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-light-sand/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Featured Treats</h2>
          <ProductSlider />
        </div>
      </section>
    </div>
  );
}
