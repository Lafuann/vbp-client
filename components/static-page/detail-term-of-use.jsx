import React from 'react'
import MultiLang from '../../language/static-page/lang-detail-term-of-use'

const DetailTermOfUse = ({ lang }) => {
  const langValue = MultiLang.find(item => item[lang])?.[lang]

  return (
    <div className="md:text-lg lg:text-xl sm:text-lg ">
      <div className="flex justify-center items-center flex-col gap-y-5 bg-contact bg-no-repeat bg-cover sm:bg-cover md:bg-cover h-[250px] sm:h-[350px] lg:h-[500px] w-full ">
        <div className="text-7xl flex flex-col justify-center items-center line-30">
          <p
            className="font-poppins text-4xl sm:text-5xl lg:text-6xl text-white mb-1"
            dangerouslySetInnerHTML={{ __html: langValue.title }}
          />
        </div>
      </div>
      <div className="sm:px-10 md:px-20 lg:pl-[78px] lg:pr-[85px] px-10 pt-[64px] lg:text-lg text-justify tracking-tighter md:break-normal">
        <h1
          className="font-poppins font-medium text-lg pb-8 pt-[10px]"
          dangerouslySetInnerHTML={{ __html: langValue.desc }}
        />
        <h2
          className="pb-3 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section1.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p2 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p3 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section1.p4 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section2.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section2.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section2.p2 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section3.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p2 }}
        />
        <ol className="font-poppins font-light text-lg list-disc pl-7">
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li1 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li2 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li3 }} />
        </ol>
        <p
          className="font-poppins font-light text-lg py-4"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p3 }}
        />
        <ol className="font-poppins font-light text-lg list-disc pl-7">
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li4 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li5 }} />
          <li dangerouslySetInnerHTML={{ __html: langValue.section3.li6 }} />
        </ol>
        <p
          className="font-poppins font-light text-lg py-4"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p4 }}
        />
        <p
          className="font-poppins font-light text-lg py-4"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p5 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p6 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section3.p7 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section4.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section4.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section4.p2 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section5.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p2 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p3 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p4 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p5 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p6 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section5.p7 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section6.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section6.p1 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section7.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section7.p1 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section8.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p2 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p3 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p4 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p5 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p6 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section8.p7 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section9.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section9.p1 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section10.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section10.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section10.p2 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section10.p3 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section11.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section11.p1 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section11.p2 }}
        />
        <p
          className="font-poppins font-light text-lg pb-6"
          dangerouslySetInnerHTML={{ __html: langValue.section11.p3 }}
        />
        <h2
          className="pb-4 font-inter font-medium text-3xl text-left"
          dangerouslySetInnerHTML={{ __html: langValue.section12.heading }}
        />
        <p
          className="font-poppins font-light text-lg pb-10"
          dangerouslySetInnerHTML={{ __html: langValue.section12.p1 }}
        />
      </div>
    </div>
  )
}

export default DetailTermOfUse
