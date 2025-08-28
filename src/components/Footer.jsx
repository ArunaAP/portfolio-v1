import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-100 text-black py-16 ">
      <div className="px-40 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Section */}
        <div className="flex flex-col md:flex-row md:space-x-16">
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm tracking-wide">
              QUICK LINKS
            </h3>
            <ul className="space-y-2 text-xl underline">
              <li>
                <a href="#" className="hover:bg-black hover:text-white">
                  HOME
                </a>
              </li>
              <li>
                <a href="#" className="hover:bg-black hover:text-white">
                  PROJECTS
                </a>
              </li>
              <li>
                <a href="#" className="hover:bg-black hover:text-white">
                  BLOG
                </a>
              </li>
            </ul>
          </div>

          {/* Extra */}
          <div className="mt-8 md:mt-0">
            <h3 className="font-semibold mb-4 text-sm tracking-wide">EXTRA</h3>
            <ul className="space-y-2 text-xl underline">
              <li>
                <a href="#" className="hover:bg-black hover:text-white">
                  RESUME
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Section */}
        <div className="ml-40">
          <h2 className=" text-4xl font-extrabold mb-4 leading-snug">
            Would love to hear from you<span className="text-black">.</span>
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            If you have requests or questions, kindly do not hesitate to contact
            me.
          </p>
          <a
            href="mailto:arunawijesinghe.me@gmail.com"
            className="text-xl font-medium underline hover:bg-black hover:text-white p-1"
          >
            arunawijesinghe.me@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
