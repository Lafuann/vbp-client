import MultiLang from '../../language/static-page/lang-detail-privacy'

function DetailPrivacy({ lang }) {
  const langValue = MultiLang.find(item => item[lang])?.[lang]

  return (
    <>
      <div className="bg-[#FFF5EF] relative">
        <div className="flex justify-center items-center flex-col gap-y-5 bg-contact bg-no-repeat bg-cover sm:bg-cover md:bg-cover h-[250px] sm:h-[350px] lg:h-[500px] w-full text-justify tracking-tighter md:break-normal">
          <div className=" text-7xl flex flex-col justify-center items-center">
            <h1 className="font-poppins text-4xl sm:text-5xl lg:text-6xl text-white mb-1">
              {langValue.title}
            </h1>
          </div>
        </div>
        <div className="sm:px-10 md:px-20 lg:pl-[78px] lg:pr-[85px] px-10 pt-[64px] lg:text-lg text-justify tracking-tighter md:break-normal">
          <h1
            className="font-poppins font-light text-lg pb-8 pt-[10px]"
            dangerouslySetInnerHTML={{ __html: langValue.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section1.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section1.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section2.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section2.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section3.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section3.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section4.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section4.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section5.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section5.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section6.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section6.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section7.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section7.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section8.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section8.desc }}
          />
          <h1
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section9.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section9.p1 }}
          />
          <p
            className="font-poppins font-light text-lg pb-6 pt-6"
            dangerouslySetInnerHTML={{ __html: langValue.section9.p2 }}
          />
          <h1 className="pb-3 font-inter font-medium text-3xl text-left">
            {langValue.section10.title}
          </h1>
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section10.desc }}
          />
          <h1 className="pb-3 font-inter font-medium text-3xl text-left">
            {langValue.section11.title}
          </h1>
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section11.desc }}
          />
          <h2
            className="pb-3 font-inter font-medium text-3xl text-left"
            dangerouslySetInnerHTML={{ __html: langValue.section12.title }}
          />
          <p
            className="font-poppins font-light text-lg pb-6"
            dangerouslySetInnerHTML={{ __html: langValue.section12.desc }}
          />
        </div>
      </div>
    </>
  )
}

export default DetailPrivacy
