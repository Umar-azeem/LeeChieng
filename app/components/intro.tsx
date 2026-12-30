import React from "react";
import Link from "next/link";

function Intro() {
  return (
    <>
      <section className="mb-16 p-2">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 text-center">
            LET{`'`}S GET INTRODUCED
          </h2>

          <div className="mt-6 space-y-4">
            <p className="text-xl md:text-2xl text-gray-800 font-medium text-center leading-snug">
              {`"`}Hi, I{`'`}m Lee, a dedicated Home Loan Advisor at First Bank
              — here to make your homeownership dreams a reality!{`"`}
            </p>

            <p className="text-gray-600 leading-relaxed text-center max-w-3xl mx-auto">
              Thank you for considering First Bank Mortgage for your homebuying
              and refinancing needs. With more than 20 years of experience in
              mortgage lending, I{`'`}m passionate about helping homebuyers,
              homeowners, and investors find financing solutions that fit their
              unique needs and goals. Whether you{`'`}re buying your first home,
              refinancing, investing in real estate, or navigating a more
              complex financial situation, I{`'`}m here to make the mortgage
              process easier to understand and help you move forward with
              confidence.
            </p>

            <p className="text-gray-600 leading-relaxed text-center max-w-3xl mx-auto">
              I specialize in working with first-time homebuyers, self-employed
              borrowers, retirees, and individuals navigating home financing
              during or after a divorce. My approach is centered on education,
              patience, and personalized guidance. Let{`'`}s talk about your
              goals and find the right path forward.
            </p>
          </div>

          <div className="mt-8 max-w-3xl mx-auto">
            <div className="relative pb-[56.25%] h-0 rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.youtube.com/embed/lH5iZp3w3A4"
                title="Meet Your Home Loan Advisor, Lee Chieng"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              />
            </div>
          </div>

          <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center max-w-2xl mx-auto">
            <p className="text-xl font-semibold text-gray-900">Lee Chieng</p>
            <p className="text-[#021B2C] font-medium">Home Loan Advisor</p>
            <p className="text-sm text-gray-500 mt-1">
              First Bank · NMLS ID 339727
            </p>
            <p className="text-sm text-gray-500 mt-1">
              790 E. Campbell Ave., Campbell, CA 95008
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm">
              <a
                href="tel:+14155692119"
                className="text-[#021B2C] font-medium hover:underline"
              >
                (415) 569-2119
              </a>
              <a
                href="mailto:leeping.chieng@fbol.com"
                className="text-[#021B2C] font-medium hover:underline break-all"
              >
                leeping.chieng@fbol.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Intro;
