export default function Footer() {
  return (
    <footer className="bg-[rgb(19,36,64)] dark:bg-[rgb(22,71,106)] text-white py-10 border-t border-[rgb(59,151,151)]/40">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-[rgb(59,151,151)] mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-[rgb(191,9,47)] cursor-pointer">About Us</li>
            <li className="hover:text-[rgb(191,9,47)] cursor-pointer">Capabilities</li>
            <li className="hover:text-[rgb(191,9,47)] cursor-pointer">Industries</li>
            <li className="hover:text-[rgb(191,9,47)] cursor-pointer">Careers</li>
            <li className="hover:text-[rgb(191,9,47)] cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-[rgb(59,151,151)] mb-3">Contact Us</h3>
          <p className="text-gray-300 text-sm">Email: support@comt.com</p>
          <p className="text-gray-300 text-sm">Phone: +91 98765 43210</p>
          <p className="text-gray-300 text-sm mt-2">
            Address: 454, .com techs,
            Rajaram block, MG Road, Gandhinagar, Gujarat, India
             </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-4">
            <div className="w-9 h-9 rounded-full bg-[rgb(191,9,47)] flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-white text-lg">f</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-[rgb(59,151,151)] flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-white text-lg">X</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-white text-lg">in</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-pink-500 flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-white text-lg">IG</span>
            </div>
          </div>
        </div>

        {/* Brand + Map */}
        <div className="max-w-xs">
          <h2 className="text-2xl font-bold text-[rgb(191,9,47)] mb-3">.cOMT</h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-3">
            Building modern apps with style, performance, and simplicity.
          </p>

          {/* Small Map */}
          <div className="rounded-lg overflow-hidden border border-[rgb(59,151,151)]/40 shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160976713!2d72.74109839749571!3d23.020497766426775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b43e632e2f1%3A0x94f6c2b4d1b0f33b!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1706872000000!5m2!1sen!2sin"
              width="100%"
              height="120"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-gray-400 text-sm mt-8 border-t border-[rgb(59,151,151)]/20 pt-4">
        © {new Date().getFullYear()} .cOMT — All Rights Reserved.
      </div>
    </footer>
  );
}
