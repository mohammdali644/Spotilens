import React from "react";

function About() {
  return (
    <div className="min-h-screen w-full bg-[#121212] px-4 py-10 md:px-10 md:py-16">
      <div className="flex flex-col items-center md:items-start max-w-7xl mx-auto gap-10">
        <div className="w-full md:w-4/5 lg:w-3/5  rounded-3xl p-6 md:p-10">
          <h2 className="text-[#fefefe] text-2xl md:text-3xl text-center md:text-left mb-4 md:mb-6">
            Who we are?
          </h2>
          <p className="text-[#fefefe] text-base md:text-lg leading-relaxed">
            We revolutionized the way people listen to music. In 2022, we
            ventured into the podcasting space, bringing innovation and a new
            generation of listeners to the medium. Later that year, we took the
            next step by entering the rapidly growing audiobook market,
            continuing to shape the future of audio. Our mission is to unlock
            the potential of human creativity—by giving a million creative
            artists the opportunity to live off their art and billions of fans
            the opportunity to enjoy and be inspired by it.
          </p>
        </div>

        <div className="flex flex-col md:flex-row w-full max-w-7xl gap-8">
          <div className="flex-1 bg-[#1e1e1e] rounded-2xl p-6 md:p-8 flex flex-col">
            <h2 className="text-2xl md:text-3xl text-[#fefefe] mb-4">
              Email :
            </h2>
            <a
              href="mailto:Spotify@gmail.com"
              className="text-lg md:text-xl text-[#4cb76e] break-words"
            >
              Spotify@gmail.com
            </a>

            <h2 className="text-2xl md:text-3xl text-[#fefefe] mt-8 mb-4">
              Phone :
            </h2>
            <a
              href="tel:+0701234567"
              className="text-lg md:text-xl text-[#4cb76e]"
            >
              070 123 45 67
            </a>

            <h2 className="text-2xl md:text-3xl text-[#fefefe] mt-8 mb-4">
              Address :
            </h2>
            <address className="text-lg md:text-xl text-[#4cb76e] not-italic break-words">
              Regeringsgatan 19, SE‑111 53 Stockholm, Sweden
            </address>

            <div className="w-full h-px  my-8" />

            <div className="w-full pt-6 border-t-2 border-gray-500 text-center">
              <span className="text-gray-500 text-sm">
                &copy; 2025 Your Music App. All Rights Reserved.
              </span>
            </div>
          </div>

          <div className="flex-1 bg-[#1e1e1e] rounded-2xl p-6 md:p-8 flex flex-col">
            <h1 className="text-[#fefefe] text-2xl text-center md:text-left mb-6">
              Contact us
            </h1>

            <label htmlFor="name" className="text-[#fefefe] text-lg mb-1 ">
              Enter your name:
            </label>
            <input
              id="name"
              type="text"
              placeholder="Name"
              className="w-full p-3 rounded-xl bg-amber-50 outline-none mb-6 "
            />

            <label htmlFor="email" className="text-[#fefefe] text-lg mb-1">
              Enter your email:
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-xl bg-amber-50 outline-none mb-6"
            />

            <label htmlFor="message" className="text-[#fefefe] text-lg mb-1">
              Enter your message:
            </label>
            <textarea
              id="message"
              placeholder="Your message"
              className="w-full h-36 p-3 rounded-xl bg-amber-50 outline-none resize-none mb-6"
            />

            <button className="w-full sm:w-auto bg-amber-50 text-black text-lg font-semibold py-2 px-6 rounded-xl mx-auto cursor-pointer hover:bg-green-400 transition">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
