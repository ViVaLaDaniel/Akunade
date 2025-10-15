import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-light-sand py-8">
      <div className="container mx-auto px-6">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Kinder Bubbe</h3>
            <p className="text-gray-600">Cozy beach vibes, delicious treats.</p>
          </div>
          <div className="mb-6 md:mb-0">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Newsletter</h3>
            <form className="flex">
              <input type="email" placeholder="Your email" className="w-full px-3 py-2 rounded-l-md focus:outline-none" />
              <button type="submit" className="bg-light-purple text-white px-4 py-2 rounded-r-md hover:bg-opacity-80">Subscribe</button>
            </form>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Social</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-600 hover:text-light-purple">Facebook</Link>
              <Link href="#" className="text-gray-600 hover:text-light-purple">Instagram</Link>
              <Link href="#" className="text-gray-600 hover:text-light-purple">Twitter</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Kinder Bubbe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
