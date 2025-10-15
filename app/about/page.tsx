const AboutPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">About Kinder Bubbe</h1>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Kinder Bubbe was born from a love for the sea and a passion for delicious treats. Our founder, a marine biologist and dessert enthusiast, wanted to create a place where people could enjoy unique flavors in a cozy, beach-inspired setting. The name 'Kinder Bubbe' is a playful nod to our bubble tea and our commitment to being kind to the environment.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Our mission is to bring joy to our customers through our delicious and creative treats while also raising awareness about marine conservation. We believe that every small action can make a big difference, and we are committed to using sustainable and eco-friendly practices in our business.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Eco-Friendly Values</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          We are dedicated to protecting our oceans. We use biodegradable and compostable materials for our packaging, and we source our ingredients from local and sustainable suppliers. A portion of our profits is donated to marine conservation organizations to support their efforts in protecting sea turtles and other marine life.
        </p>
      </section>
    </div>
  );
};

export default AboutPage;
