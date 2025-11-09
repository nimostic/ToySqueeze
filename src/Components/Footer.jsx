import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-indigo-600 text-white py-10">
      <div className="w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-8 md:space-y-0">
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold mb-2">ToySqueeze</h2>
            <p className="text-gray-200 max-w-sm">
              Your go-to platform for fun, creative, and safe toys. Inspiring
              playtime adventures for kids of all ages!
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-2">
            <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
            <a
              href="/terms"
              className="hover:text-yellow-300 transition-colors"
            >
              Terms & Conditions
            </a>
            <a
              href="/privacy"
              className="hover:text-yellow-300 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/contact"
              className="hover:text-yellow-300 transition-colors"
            >
              Contact Us
            </a>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
            <div className="flex space-x-4 text-xl">
              <a
                href="https://www.facebook.com/riyadreverie"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition-colors"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://x.com/abunayeemriyad"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition-colors"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com/riyad_reverie/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition-colors"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 border-t border-indigo-400 pt-4 text-center text-gray-300 text-sm">
          &copy; 2025 ToySqueeze. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
