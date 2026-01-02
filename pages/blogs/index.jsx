import Footer from '@/components/Footer'
import Header from '@/components/Header'
import CardBlog from '@/components/card/cardBlog'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { BiSearch } from 'react-icons/bi'
import Link from 'next/link'
import MultiLang from '@/language/pages/lang-blogs'
import { currentLang } from '@/language/language'
import { AiFillInstagram } from 'react-icons/ai'
import { FaFacebookF, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa'
import SkeletonLoading from '@/components/SkeletonLoading'

// getserversideprops function
export async function getServerSideProps(context) {
  const props = {
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    preblogs: [],
    rawresponse: [],
    precategories: [],
    prelatest: [],
    title: context.query && context.query.title ? context.query.title : '',
  }

  await axios
    .get(
      `${process.env.base_url}/blogs?limit=10&lang=${
        props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
      }${props.title ? `&title=` + props.title : ''}`,
    )
    .then(res => {
      if (res.data.status) {
        props.preblogs = res.data.data
        props.rawresponse = res.data
      }
    })
    .catch(err => console.log('err', err))

  await axios
    .get(
      `${process.env.base_url}/blogs?limit=5&lang=${
        props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
      }`,
    )
    .then(res => {
      if (res.data.status) {
        props.prelatest = res.data.data
      }
    })
    .catch(err => console.log('err', err))

  await axios
    .get(
      `${process.env.base_url}/blog-categories?lang=${
        props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
      }`,
    )
    .then(res => {
      if (res.data.status) props.precategories = res.data.data
    })
    .catch(err => console.log('err', err))

  return { props }
}

const Blogs = props => {
  const [blogs, setBlogs] = useState(props.preblogs)
  const [isLoad, setIsLoad] = useState(false)
  const [page, setPage] = useState(props.preblogs.length >= 1 ? 1 : 0)
  const [selectedCat, setSelectedCat] = useState({
    id: '',
    name: '',
  })
  const [search, setSearch] = useState(props?.title ?? '')
  const [total, setTotal] = useState(props.preblogs.length)
  const [more, setMore] = useState(true)
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }

  const handleChange = e => {
    const { value } = e.target
    setSearch(value)
  }

  const handleSearch = async e => {
    e.preventDefault()
    setIsLoad(true)
    if (search) {
      await axios
        .get(
          `${process.env.base_url}/blogs?limit=10&lang=${
            props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
          }&title=${search}`,
        )
        .then(res => {
          setIsLoad(false)
          if (res.data.status) setBlogs(res.data.data)
        })
        .catch(err => console.log('err', err))
    } else {
      await axios
        .get(
          `${process.env.base_url}/blogs?limit=10&lang=${
            props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
          }`,
        )
        .then(res => {
          setIsLoad(false)
          if (res.data.status) setBlogs(res.data.data)
        })
        .catch(err => console.log('err', err))
    }
  }

  const loadMore = async () => {
    setIsLoad(true)
    let temp = page + 1
    await axios
      .get(
        `${process.env.base_url}/blogs?limit=10&page=${temp}&lang=${
          props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
        }${search ? `&title=${search}` : ''}`,
      )
      .then(res => {
        let pages = page
        if (res.data.data.length) pages = page + 1
        setIsLoad(false)
        setPage(pages)
        setTotal(res.data.data.length + blogs.length)
        let temp = JSON.parse(JSON.stringify(blogs))
        setBlogs([...temp, ...res.data.data])
        if (res.data.data.length === 0 && !blogs.length) {
          setMore(false)
        } else if (res.data.data.length === 0 && blogs.length) {
          setTotal(total)
          setMore(false)
        }
      })
      .catch(err => {
        console.log('err', err)
        setIsLoad(false)
        setMore(false)
      })
  }

  const handleChangeCat = async val => {
    if (val.id === selectedCat.id) {
      setSelectedCat({ id: '', name: '' })
      setIsLoad(true)
      await axios
        .get(
          `${process.env.base_url}/blogs?limit=10&lang=${
            props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
          }`,
        )
        .then(res => {
          setBlogs(res.data.data)
          setIsLoad(false)
        })
        .catch(err => {
          console.log('err', err)
          setIsLoad(false)
        })
    } else {
      setSelectedCat({ id: val.id, name: val.name })
      setIsLoad(true)
      await axios
        .get(
          `${process.env.base_url}/blogs?limit=10&lang=${
            props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
          }&category=${val.id}`,
        )
        .then(res => {
          setBlogs(res.data.data)
          setIsLoad(false)
        })
        .catch(err => {
          console.log('err', err)
          setIsLoad(false)
        })
    }
  }

  const langValue = MultiLang.find(item => item[props.lang])?.[props.lang]
  const langValue2 = currentLang.find(itm => itm.key === props.lang).data

  return (
    <>
      <Header />
      <div className="bg-blog-cover h-[250px] sm:h-[350px] lg:h-[489px] xl:h-[550px] w-full bg-cover bg-no-repeat bg-center relative transition duration-2000 ease-in-out transform" />
      <div className="container flex-1 mx-auto mb-10">
        <div className="mt-16 w-full flex flex-col gap-5 md:gap-16 items-center justify-center mb-24 md:px-0 px-6">
          <h1 className="text-2xl lg:text-[3.8rem] text-primary-orange font-poppins font-bold md:text-start text-center">
            {langValue.title}
          </h1>
          <form
            onSubmit={handleSearch}
            className="relative lg:w-max w-full h-max flex justify-center "
          >
            <input
              type="search"
              name="search"
              id="search"
              value={search}
              onChange={handleChange}
              placeholder={langValue.placeholderSearch}
              className="md:pl-10 pl-5 py-6 md:pr-24 pr-[70px] rounded-full focus:outline-none lg:w-[884px] w-full h-[61px] border border-[#E9E9E9] font-poppins"
            />
            <button
              type="submit"
              className="md:w-[76px] w-16 h-[61px] bg-primary-orange flex justify-center items-center absolute top-0 right-0 rounded-r-full"
            >
              <BiSearch className="text-white text-3xl" />
            </button>
          </form>
        </div>
        <div className="lg:px-10 px-2 flex flex-col">
          <div className="bg-white h-max w-full flex items-center justify-center lg:gap-8 gap-4 px-4 mb-7 py-4 flex-wrap overflow-hidden">
            {props?.precategories.length >= 1
              ? props.precategories.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleChangeCat({ id: item.id, name: item.category })}
                    className={`hover:text-primary-orange  whitespace-nowrap overflow-hidden ${
                      selectedCat.name === item.category ? 'text-primary-orange' : 'text-[#212121]'
                    } font-poppins text-xl font-normal leading-8`}
                  >
                    {item.category}
                  </button>
                ))
              : ''}
          </div>
          <div className="flex flex-row gap-5 items-center mb-16">
            <hr className="bg-primary-orange w-full h-1" />
            <p className="text-primary-orange text-2xl font-medium whitespace-nowrap">
              {selectedCat.name ? selectedCat.name : <span className="text-3xl">•</span>}
            </p>
            <hr className="bg-primary-orange w-full h-1" />
          </div>
          <div className="lg:grid lg:grid-cols-4 flex flex-col gap-9">
            <div className="col-span-3">
              {isLoad ? (
                <div className="my-20 spinner"></div>
              ) : (
                <div className=" bg-white h-max px-6 py-7 flex flex-col gap-11">
                  {blogs.length >= 1 ? (
                    blogs.map((item, index) => (
                      <CardBlog
                        data={item}
                        key={index}
                        lang={props.lang}
                        currency={props.currency}
                      />
                    ))
                  ) : (
                    <h1 className="w-full h-full text-center text-primary-gray text-2xl py-4">
                      {langValue2.no_data_found}
                    </h1>
                  )}
                </div>
              )}
            </div>
            <aside className="col-span-1 sticky top-[7.5em] bg-white px-4 flex h-max flex-col items-center">
              <h1 className="text-[#4E4E4E] font-poppins text-2xl font-medium leading-10 py-2 mb-8 capitalize">
                {langValue2.latest_articles}
              </h1>
              <div className="flex flex-col gap-7 w-full">
                {props?.prelatest.length >= 1 ? (
                  props.prelatest.map((item, index) => (
                    <Link
                      href={`/blogs/${item.slug}?lang=${props.lang}&currency=${props.currency}`}
                      key={index}
                    >
                      <a>
                        <div className="flex flex-row gap-3 w-full">
                          <div className="w-2/5 h-full object-cover">
                            {!isImageReady && <SkeletonLoading />}
                            <Image
                              onLoadingComplete={handleImageLoad}
                              loading="lazy"
                              layout="responsive"
                              className="object-cover"
                              width={5}
                              height={4.2}
                              src={item.cover ? item.cover : '/images/not-found.webp'}
                              alt="cover"
                            />
                          </div>
                          <div className="flex flex-col w-3/5">
                            <p className="text-[$4E4E4E] font-poppins lg:text-sm text-2xl font-medium leading-5 line-clamp-3">
                              {item.title}
                            </p>
                            <p className="text-primary-orange lg:text-xs text-base leading-8 font-poppins">
                              {item.category}
                            </p>
                          </div>
                        </div>
                      </a>
                    </Link>
                  ))
                ) : (
                  <h1 className="w-screen h-screen text-center text-primary-gray">
                    {langValue2.no_data_found}
                  </h1>
                )}
              </div>
              <div className="mt-14 flex flex-col gap-3 items-center">
                <p className="text-primary-purple-2 text-base font-medium leading-normal capitalize">
                  {langValue2.follow_us}
                </p>
                <div className="flex gap-2 pb-6 items-center">
                  {/*section for icons*/}
                  <a
                    href="https://www.instagram.com/villabaliparadise/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <AiFillInstagram size={'18px'} className="text-primary-orange" />
                  </a>
                  <a
                    href="https://www.facebook.com/villabaliparadise"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaFacebookF size={'16px'} className="text-primary-orange" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@villabaliparadise"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaTiktok size={'16px'} className="text-primary-orange" />
                  </a>
                  <a
                    href="https://www.youtube.com/@villabaliparadise"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaYoutube size={'16px'} className="text-primary-orange" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/villa-bali-paradise"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedinIn size={'16px'} className="text-primary-orange" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
          {total < 10 * page ? (
            ''
          ) : (
            <div className="w-full h-max flex justify-center mt-8 mb-20">
              <button
                onClick={loadMore}
                className="bg-primary-orange w-48 h-[52px] rounded-md text-white text-xl font-medium leading-normal hover:brightness-95"
              >
                View More
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Blogs
