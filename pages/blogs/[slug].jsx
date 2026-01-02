import Footer from '@/components/Footer'
import Header from '@/components/Header'
import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import parse from 'html-react-parser'
import { GoSearch } from 'react-icons/go'
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { FacebookShareButton, LinkedinShareButton, WhatsappShareButton } from 'react-share'
import Head from 'next/head'
import moment from 'moment'
import 'moment-timezone'
import MultiLang from '@/language/pages/lang-blogs'
import SkeletonLoading from '@/components/SkeletonLoading'

export async function getServerSideProps(context) {
  const props = {
    slug: context.query.slug,
    data: [],
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    prelatest: [],
    prerecommend: [],
  }

  await axios
    .get(
      `${process.env.base_url}/blogs?slug=${props.slug}&lang=${
        props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
      }`,
    )
    .then(res => {
      if (res.data.status) {
        props.data = res.data.data
      }
    })
    .catch(err => {
      console.log('err', err)
      props.data = []
    })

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

  return { props }
}

const SearchInput = props => {
  const [value, setValue] = useState('')
  const handleSearch = e => {
    e.preventDefault()
    window.open(`/blogs?title=${value}&lang=${props.lang}&currency=${props.currency}`, '_blank')
  }

  return (
    <form onSubmit={handleSearch} className={`relative ${props.className}`}>
      <input
        required
        value={value}
        onChange={e => setValue(e.target.value)}
        type="search"
        id="search"
        name="search"
        className="bg-white w-full h-[69px] py-6 pl-9 pr-16 font-poppins"
        placeholder={MultiLang.find(item => item[props.lang])?.[props.lang].search_placeholder}
      />
      <button type="submit">
        <GoSearch className="text-primary-light-gray absolute top-5 right-9" size={'24px'} />
      </button>
    </form>
  )
}

function DetailBlog(props) {
  const [url, setUrl] = useState('')
  const langValue = MultiLang.find(item => item[props.lang])?.[props.lang]
  useEffect(() => {
    setTimeout(() => {
      setUrl(window.location.href)
    }, 1000)
  }, [])
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }
  return (
    <>
      <Head>
        <title>{`Villa Bali Paradise - ${props.data.title}`}</title>
        <meta
          name="description"
          content={props.data.summary !== undefined ? props.data.summary : ''}
        />
        <meta name="author" content="Villa Bali Paradise" />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content={`${
            props.data.title !== undefined
              ? props.data.title
              : props.data.slug.split('-').join(' ').substring(0, 38)
          } - Villa Bali Paradise`}
        />
        <meta
          property="og:image"
          content={props.data.cover ? props.data.cover : '/images/not-found.webp'}
        />
        <meta property="og:site_name" content="villabaliparadise.com" />
        <meta
          property="og:description"
          content={props.data.summary !== undefined ? props.data.summary.substring(0, 199) : ''}
        />
      </Head>
      <Header />
      <div className="flex flex-col w-full h-full mb-10">
        <div className="w-full h-16 bg-white grid grid-cols-12 md:px-16 px-6 gap-5 md:gap-0 items-center mb-12">
          <div className="lg:col-span-11 col-span-9">
            <div className="text-lg md:text-2xl flex w-full font-medium md:font-normal text-primary-gray font-poppins ">
              <p className="md:block hidden w-max whitespace-nowrap">{props.data.category} / </p>
              <p className="w-full truncate">
                &nbsp;
                {props.data.title} Discover Balis Enchanting Culture and Essential Travel Etiquette
                for a Fulfilling Visit
              </p>
            </div>
          </div>
          <div className="lg:col-span-1 col-span-3 flex justify-end">
            <Link href="/">
              <a className="text-sm md:text-base text text-primary-gray">{langValue.home}</a>
            </Link>
          </div>
        </div>
        <div className="lg:container lg:mx-auto px-6">
          <div className="w-full h-full lg:grid lg:grid-cols-3 flex flex-col gap-8 ">
            <SearchInput lang={props.lang} currency={props.currency} className="lg:hidden block" />
            {/* left */}
            <div className="col-span-2 w-full h-max md:px-12 px-6 py-10 flex flex-col bg-white">
              <div className="bg-[#F5F4FF] w-max px-4 py-1 mb-5">
                <p className="text-primary-orange text-base font-poppins font-medium">
                  {props.data.category}
                </p>
              </div>
              <h1 className="text-[#422925] font-poppins text-3xl font-medium mb-3">
                {props.data.title}
              </h1>
              <div className="flex flex-row gap-8 w-max mb-2 items-center">
                <p className="text-[#ABB2C2] text-base text-justify tracking-tighter md:break-normal font-poppins leading-8">
                  {props.data.author}
                </p>
                <span className="text-[#ABB2C2] text-base text-justify tracking-tighter md:break-normal font-poppins leading-8">
                  |
                </span>
                <p className="text-[#ABB2C2] text-base text-justify tracking-tighter md:break-normal font-poppins leading-8">
                  {moment(props.data.created_at).format('MMM DD, yyyy')}
                </p>
              </div>
              <hr className="mb-11 bg-primary-light-gray-2 w-full h-max" />
              <div className="flex justify-center items-center w-full h-max rounded-xl overflow-hidden ">
                <div className="w-full h-full object-contain mb-10">
                  {!isImageReady && <SkeletonLoading />}
                  <Image
                    onLoadingComplete={handleImageLoad}
                    loading="lazy"
                    src={props.data.cover ?? '/images/not-found.webp'}
                    alt="cover"
                    className="object-contain w-full h-full"
                    layout="responsive"
                    width={1}
                    f
                    height={0.7}
                  />
                </div>
              </div>
              <div className="leading-[30px] text-justify  font-poppins text-primary-gray">
                {parse(props.data.description)}
              </div>
            </div>
            {/* right */}
            <div className="col-span-1 w-full h-full flex flex-col gap-7">
              <SearchInput
                lang={props.lang}
                currency={props.currency}
                className="lg:block hidden"
              />
              <div className="bg-white py-5 flex flex-col justify-center items-center w-full h-max gap-3 rounded-xl">
                <p className="text-primary-gray text-2xl font-normal leading-normal font-poppins">
                  {langValue.share_article}
                </p>
                <div className="flex flex-row gap-2 w-max h-max">
                  <FacebookShareButton quote={props.data.title} title={props.data.title} url={url}>
                    <div className="rounded-full bg-[#F5F4FF] w-8 h-8 flex items-center justify-center">
                      <FaFacebookF size={'20px'} className="text-primary-orange" />
                    </div>
                  </FacebookShareButton>
                  <LinkedinShareButton
                    url={url}
                    title={props.data.title}
                    summary={props.data.summary}
                  >
                    <div className="rounded-full bg-[#F5F4FF] w-8 h-8 flex items-center justify-center">
                      <FaLinkedinIn size={'20px'} className="text-primary-orange" />
                    </div>
                  </LinkedinShareButton>
                  <WhatsappShareButton separator=" - " title={props.data.title} url={url}>
                    <div className="rounded-full bg-[#F5F4FF] w-8 h-8 flex items-center justify-center">
                      <FaWhatsapp size={'20px'} className="text-primary-orange" />
                    </div>
                  </WhatsappShareButton>
                </div>
              </div>
              <div className="bg-white w-full h-max max-h-[78vh] rounded-xl sticky top-[7.5em]">
                <div className="flex justify-center items-center h-14 sticky top-0 bg-white z-10">
                  <h1 className="text-primary-gray text-2xl font-medium leading-10 font-poppins capitalize">
                    {langValue.latest_articles}
                  </h1>
                </div>
                <hr className="bg-primary-light-gray-2 w-full h-max mb-8" />
                <div className="flex flex-col gap-5 px-7 mb-10 font-poppins">
                  {props?.prelatest.length >= 1 ? (
                    props.prelatest.map((item, index) => (
                      <>
                        <Link
                          href={`/blogs/${item.slug}?lang=${props.lang}&currency=${props.currency}`}
                          key={index}
                        >
                          <a
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-row gap-3 w-full hover:backdrop-brightness-90 group"
                          >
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
                            <div className="flex flex-col w-3/5 py-2">
                              <p className="text-[$4E4E4E] font-poppins lg:text-sm text-2xl font-medium leading-5 line-clamp-3 group-hover:underline">
                                {item.title}
                              </p>
                              <p className="text-primary-orange lg:text-xs text-base leading-8 font-poppins">
                                {item.category}
                              </p>
                            </div>
                          </a>
                        </Link>
                      </>
                    ))
                  ) : (
                    <h1 className="w-screen h-screen text-center text-primary-gray">
                      No Blogs Found
                    </h1>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default DetailBlog
