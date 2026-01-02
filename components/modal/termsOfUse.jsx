import MultiLang from '@/language/static-page/lang-detail-term-of-use'
import React from 'react'

function TermsOfUse({ openPopup, lang }) {
  const langValue = MultiLang.find(item => item[lang])?.[lang]
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[999]">
      <div className="m-auto h-5/6 w-5/6 overflow-y-scroll custom-scrollbar rounded-lg bg-white p-8 text-justify tracking-tighter md:break-normal items-center justify-center">
        <h2
          className="font-inter font-normal text-xl"
          dangerouslySetInnerHTML={{ __html: langValue.title }}
        />
        <hr className="border-t border-gray-300 mt-6 mb-2" />
        <h1
          className="font-poppins font-medium text-base pb-8"
          dangerouslySetInnerHTML={{ __html: langValue.desc }}
        />
        <h2
          className="pb-3 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section1.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p2 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p3 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p4 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section2.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section2.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section2.p2 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section3.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p2 }}
        />
        <ol className="font-poppins font-light text-base list-disc pl-7">
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li1 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li2 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li3 }} />
        </ol>
        <p
          className="font-poppins font-light text-base py-4"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p3 }}
        />
        <ol className="font-poppins font-light text-base list-disc pl-7">
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li4 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li5 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li6 }} />
        </ol>
        <p
          className="font-poppins font-light text-base py-4"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p4 }}
        />
        <p
          className="font-poppins font-light text-base py-4"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p5 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p6 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p7 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section4.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section4.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section4.p2 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section5.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p2 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p3 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p4 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p5 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p6 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p7 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section6.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section6.p1 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section7.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section7.p1 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section8.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p2 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p3 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p4 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p5 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p6 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p7 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section9.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section9.p1 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section10.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section10.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section10.p2 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section10.p3 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section11.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section11.p1 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section11.p2 }}
        />
        <p
          className="font-poppins font-light text-base pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section11.p3 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section12.heading }}
        />
        <p
          className="font-poppins font-light text-base pb-10"
          dangerouslySetInnerHTML={{ __html: langValue.section12.p1 }}
        />
        <button
          className="mt-6 bg-white text-[#7C7C7C] px-4 py-2 border-2 rounded-none"
          onClick={openPopup}
        >
          Close
        </button>
        <hr className="border-t border-gray-300 mt-4 mb-2" />
      </div>
    </div>
  )
}

export default TermsOfUse
