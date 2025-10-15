const ContactPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Contact Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Location</h2>
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">[Embedded Map Placeholder]</p>
          </div>
          <p className="mt-4 text-lg text-gray-600">
            123 Beachside Ave,
            <br />
            Valencia, Spain
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">Social Media</h3>
              <div className="flex space-x-4 mt-2">
                <a href="#" className="text-light-purple hover:underline">Facebook</a>
                <a href="#" className="text-light-purple hover:underline">Instagram</a>
                <a href="#" className="text-light-purple hover:underline">Twitter</a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Quick Contact</h3>
              <div className="flex space-x-4 mt-2">
                <a href="https://wa.me/1234567890" className="text-light-purple hover:underline">WhatsApp</a>
                <a href="https://t.me/yourusername" className="text-light-purple hover:underline">Telegram</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
