export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">About Us</h2>
          <p className="text-sm leading-6">
            Music School is a premier institution dedicated to teaching the art
            and science of music. We nurture talent from the ground up,
            fostering a vibrant community of musicians.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-5">
            <a href="#" className="hover:text-white transition">
              <i className="ri-facebook-fill text-xl"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="ri-instagram-fill text-xl"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="ri-twitter-x-fill text-xl"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="ri-linkedin-fill text-xl"></i>
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer transition">Piano</li>
            <li className="hover:text-white cursor-pointer transition">Guitar</li>
            <li className="hover:text-white cursor-pointer transition">Voice</li>
            <li className="hover:text-white cursor-pointer transition">Drums</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer transition">About Us</li>
            <li className="hover:text-white cursor-pointer transition">Portfolio</li>
            <li className="hover:text-white cursor-pointer transition">Contact</li>
            <li className="hover:text-white cursor-pointer transition">Careers</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <p className="text-sm">Email: support@yourbrand.com</p>
          <p className="text-sm">Phone: +92 300 1234567</p>
          <p className="text-sm">Location: Karachi, Pakistan</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        © {new Date().getFullYear()} Music — All rights reserved.
      </div>
    </footer>
  );
}
