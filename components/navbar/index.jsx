import { XMarkIcon } from '@heroicons/react/20/solid'
import { Bars3Icon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { GoSearch } from 'react-icons/go'
import { SlSocialInstagram } from 'react-icons/sl'
import { PiWhatsappLogoLight } from 'react-icons/pi'
import { ImMenu, ImWhatsapp } from 'react-icons/im'
import { BiChevronDown, BiSearch } from 'react-icons/bi'
import { useRouter } from 'next/router'
import PopupWrapper from '../modal/PopupWrapper'
import { currentLang } from '@/language/language'
import SkeletonLoading from '../SkeletonLoading'
import axios from 'axios'

const Navbar = () => {
  const router = useRouter()
  const query = router.query
  const [onSearch, setOnSearch] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [currOpen, setCurrOpen] = useState(false)
  const [show, setShow] = useState(false)
  const [choosenLang, setChoosenLang] = useState('')
  const [choosenCurr, setChoosenCurr] = useState('')
  const [queryLang, setQueryLang] = useState('')
  const [queryCurr, setQueryCurr] = useState('')
  const [search, setSearch] = useState('')
  const [villas, setVilla] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  // create me useState lang, setLang
  const [lang, setLang] = useState('')

  useEffect(() => {
    const lang = window.localStorage.getItem('lang')
    const currency = window.localStorage.getItem('currency')
    if (!currency) {
      window.localStorage.setItem('currency', 'IDR')
      setChoosenCurr('IDR')
    } else {
      setChoosenCurr(currency)
    }
    if (!lang) {
      window.localStorage.setItem('lang', 'en')
      setChoosenLang('en')
    } else {
      setChoosenLang(lang)
    }
  }, [])

  useEffect(() => {
    if (router.query) {
      setQueryLang(router.query.lang)
      setQueryCurr(router.query.currency)
    }
  }, [router])

  useEffect(() => {
    if (!router.pathname.includes('villas')) {
      window.localStorage.removeItem('villas_filter')
    }
    if (!router.pathname.includes('instant')) {
      window.localStorage.removeItem('instant_filter')
    }
  }, [router.pathname])

  useEffect(() => {
    if (window.localStorage.getItem('lang')) {
      setLang(window.localStorage.getItem('lang'))
    }
  }, [])

  const langs = [
    {
      name: 'Inggris',
      code: 'en',
    },
    {
      name: 'Indonesia',
      code: 'id',
    },
    // {
    //   name: 'France',
    //   code: 'fr',
    // },
    // {
    //   name: 'Portugal',
    //   code: 'pt',
    // },
    // {
    //   name: 'China',
    //   code: 'zh',
    // },
    // {
    //   name: 'Korea',
    //   code: 'ko',
    // },
    // {
    //   name: 'Jepang',
    //   code: 'ja',
    // },
    // {
    //   name: 'Jerman',
    //   code: 'de',
    // },
    // {
    //   name: 'Spanyol',
    //   code: 'es',
    // },
    // {
    //   name: 'Rusia',
    //   code: 'ru',
    // },
  ]

  // const currencies = ['IDR', 'EUR', 'USD', 'GPB', 'AUD']
  const currencies = ['IDR']

  const scrollToMedia = () => {
    const mediaElement = document.getElementById('media')

    if (router.pathname === '/') {
      if (mediaElement) {
        mediaElement.scrollIntoView({ behavior: 'smooth' })
        setShow(false)
      }
    } else {
      router.push('/#media')
    }
  }

  const handleOpenSearch = () => {
    if (onSearch === false) {
      setOnSearch(true)
      document.querySelector('html').style.overflow = 'hidden'
    } else {
      setSearch('')
      setOnSearch(false)
      document.documentElement.removeAttribute('style')
    }
  }

  const handleCloseSearch = () => {
    setSearch('')
    setOnSearch(false)
    document.documentElement.removeAttribute('style')
  }

  const handleChangeSearch = e => {
    setSearch(e.target.value)
    setIsLoading(true)
    if (e.target.value !== '')
      setTimeout(() => {
        if (e.target.value) {
          axios
            .get(
              `${process.env.base_url}/villas?limit=10&type_villa=all&lang=${lang}${`&name=` + e.target.value}`,
              {
                headers: {
                  'Access-Control-Allow-Origin': '*',
                  'Content-Type': 'application/json',
                },
              },
            )
            .then(res => {
              setIsLoading(false)
              if (res.data.status) {
                setVilla(res.data.data)
              } else {
                setVilla([])
              }
            })
            .catch(err => {
              setIsLoading(false)
              setVilla([])
            })
        } else {
          setIsLoading(false)
          setVilla([])
        }
      }, 1000)
  }

  const handleClickElasticSearch = (e, name) => {
    setSearch(name)
    handleSearch(e, name)
    handleOpenSearch()
  }

  const handleSearch = (e, value) => {
    e.preventDefault()
    if (search !== '') {
      window.location.href = `/villas?name=${value ?? search}&lang=${choosenLang}&currency=${choosenCurr}`
    }
  }

  const handleClickLang = () => {
    setLangOpen(!langOpen)
  }

  const handleClickCurr = () => {
    setCurrOpen(!currOpen)
  }

  const handleChangeLang = code => {
    setLangOpen(false)
    if (code !== choosenLang) {
      window.localStorage.setItem('lang', code)
      setChoosenLang(code)
      router.push(
        {
          pathname: router.pathname,
          query: { ...router.query, lang: code },
        },
        undefined,
        { shallow: true },
      )
      setTimeout(() => {
        window.location.reload()
      }, 500)
    }
  }

  const handleChangeCurrency = val => {
    setCurrOpen(false)
    if (val !== choosenCurr) {
      window.localStorage.setItem('currency', val)
      setChoosenCurr(val)
      router.push(
        {
          pathname: router.pathname,
          query: { ...router.query, currency: val },
        },
        undefined,
        { shallow: true },
      )
      setTimeout(() => {
        window.location.reload()
      }, 500)
    }
  }

  // hidden overflow when drawer is open
  useEffect(() => {
    if (show) {
      document.querySelector('html').style.overflow = 'hidden'
    } else {
      document.documentElement.removeAttribute('style')
    }
  }, [show])

  useEffect(() => {
    // Ambil nilai 'lang' dari localStorage
    const storedLang = localStorage.getItem('lang')
    const storedCurr = localStorage.getItem('currency')
    if (storedLang) {
      const currentUrl = window.location.href
      const updatedUrl = new URL(currentUrl)
      updatedUrl.searchParams.set('lang', storedLang)
    }
    if (storedCurr) {
      const currentUrl = window.location.href
      const updatedUrl = new URL(currentUrl)
      updatedUrl.searchParams.set('currency', storedCurr)
    }
  }, [queryLang, queryCurr])
  return (
    <>
      <div className="relative mx-auto flex h-28 items-center bg-primary-purple px-5 py-2 max-md:h-[100px] md:pl-1 md:pr-[30px]">
        <div className="relative -ml-2 h-[100px] w-28 overflow-hidden md:ml-3 md:h-28 md:w-32">
          <Link href={`/?lang=${query.lang}&currency=${query.currency}`}>
            <a className="absolute -top-2 left-0 h-28 w-28 md:w-32">
              <Image
                loading="lazy"
                width={1}
                height={1}
                layout="responsive"
                src="/asset/Main Logo.JPG"
                alt="logo"
              />
            </a>
          </Link>
        </div>
        <div className="flex h-full grow flex-col justify-between pb-0 md:pb-3 md:pt-2">
          <div className="mr-12 hidden items-center justify-end gap-2 gap-x-1 text-gray-50 md:gap-2 lg:flex">
            <PopupWrapper setOpen={setCurrOpen} name={'currency'}>
              <div className="relative">
                <button
                  onClick={handleClickCurr}
                  className="flex h-7 w-[74px] items-center justify-between rounded-full bg-white pl-4 pr-2"
                >
                  <p className="font-inter text-base font-light text-primary-gray">{choosenCurr}</p>
                  <BiChevronDown className="text-base text-primary-gray" />
                </button>
                {currOpen && (
                  <div className="absolute right-0 top-7 z-[999] flex w-20 flex-col bg-white shadow-md shadow-black">
                    {currencies.map((item, index) => (
                      <div
                        className="h-full w-full cursor-pointer px-2 py-1 text-sm text-primary-gray hover:bg-gray-300"
                        onClick={() => handleChangeCurrency(item)}
                        key={index}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </PopupWrapper>
            <PopupWrapper setOpen={setLangOpen} name={'language'}>
              <div className="relative">
                <button
                  onClick={handleClickLang}
                  className="flex h-7 w-[74px] items-center justify-between rounded-full bg-white pl-4 pr-2"
                >
                  <div className="h-3 w-6">
                    <Image
                      // loader={() => <SkeletonLoading />}

                      loading="lazy"
                      src={`/icons/flags/${choosenLang}.webp`}
                      layout="responsive"
                      width={2.5}
                      height={1.5}
                      alt="flag"
                    />
                  </div>
                  <BiChevronDown className="text-base text-primary-gray" />
                </button>
                {langOpen && (
                  <div className="absolute right-0 top-7 z-[999] flex w-max flex-col bg-white shadow-md shadow-black">
                    {langs.map((item, index) => (
                      <div
                        className="flex h-full w-full cursor-pointer items-center gap-2 px-2 py-2 hover:bg-gray-300"
                        onClick={() => handleChangeLang(item.code)}
                        key={index}
                      >
                        <div className="h-max w-6">
                          <Image
                            // loader={() => <SkeletonLoading />}

                            loading="lazy"
                            src={`/icons/flags/${item.code}.webp`}
                            width={1}
                            height={0.7}
                            layout="responsive"
                            alt={item}
                          />
                        </div>
                        <p className="text-sm text-primary-gray">{item.name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </PopupWrapper>
          </div>
          <div className="pb-0.1 hidden items-center justify-end font-poppins text-[16px] font-medium text-gray-50 lg:flex">
            <div
              className={`flex w-full font-poppins ${
                lang === 'zh' || lang === 'ko' || lang === 'en' || lang === 'ja'
                  ? 'gap-3 pr-[14px] text-base'
                  : 'gap-3 pr-3 text-sm'
              } items-center justify-end font-medium`}
            >
              <Link href={`/instant-book?lang=${query.lang}&currency=${query.currency}`}>
                <a
                  className={`hidden uppercase hover:text-[#DA8E63] ${
                    router.pathname.includes('instant') && 'text-[#DA8E63]'
                  }`}
                >
                  {lang && currentLang.find(itm => itm.key === lang).data.instant_book}
                </a>
              </Link>
              <Link href={`/villas?lang=${query.lang}&currency=${query.currency}`}>
                <a
                  className={`uppercase hover:text-[#DA8E63] ${
                    router.pathname.includes('villa') && 'text-[#DA8E63]'
                  }`}
                >
                  {lang && currentLang.find(itm => itm.key === lang).data.all_villas}
                </a>
              </Link>
              <Link href={`/tours?lang=${query.lang}&currency=${query.currency}`}>
                <a
                  className={`uppercase hover:text-[#DA8E63] ${
                    router.pathname.includes('tour') && 'text-[#DA8E63]'
                  }`}
                >
                  {lang && currentLang.find(itm => itm.key === lang).data.tours}
                </a>
              </Link>
              <Link href={`/service?lang=${query.lang}&currency=${query.currency}`}>
                <a
                  className={`uppercase hover:text-[#DA8E63] ${
                    router.pathname.includes('service') && 'text-[#DA8E63]'
                  }`}
                >
                  {lang && currentLang.find(itm => itm.key === lang).data.enhanced_services}
                </a>
              </Link>
              <Link href={`/about-us?lang=${query.lang}&currency=${query.currency}`}>
                <a
                  className={`uppercase hover:text-[#DA8E63] ${
                    router.pathname === '/about-us' && 'text-[#DA8E63]'
                  }`}
                >
                  {lang && currentLang.find(itm => itm.key === lang).data.about_us}
                </a>
              </Link>
            </div>
            |
            <div
              className={`flex items-center justify-center space-x-[13px] max-lg:flex-col lg:flex ${
                lang === 'zh' || lang === 'ko' || lang === 'en' || lang === 'ja'
                  ? 'px-[14px]'
                  : 'px-2'
              }`}
            >
              <a
                href="https://www.instagram.com/villabaliparadise/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="hover:text-[#DA8E63] max-lg:pl-3">
                  <SlSocialInstagram size="1.2rem" href="#" className="max-lg:h-4 max-lg:w-4" />
                </div>
              </a>
              <a
                href="https://wa.me/6281957117788?text=Hello%20VBP,%20I'm%20in%20need%20of%20help%20or%20advice"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="hover:text-[#DA8E63]">
                  <PiWhatsappLogoLight size="1.5rem" href="#" className="max-lg:h-5 max-lg:w-5" />
                </div>
              </a>
            </div>
            |
            <Link href={`/contact-us?lang=${query.lang}&currency=${query.currency}`}>
              <a
                className={`text-[12px] hover:text-[#DA8E63] ${
                  lang === 'zh' || lang === 'ko' || lang === 'en' || lang === 'ja'
                    ? 'px-[14px] text-base'
                    : 'px-2 text-sm'
                } whitespace-nowrap uppercase ${
                  router.pathname === '/contact-us' && 'text-[#DA8E63]'
                }`}
              >
                {lang && currentLang.find(itm => itm.key === lang).data.contact_us}
              </a>
            </Link>
            |
            <div
              className={`flex ${
                lang === 'zh' || lang === 'ko' || lang === 'en' || lang === 'ja'
                  ? 'pl-[14px]'
                  : 'pl-2'
              } items-center`}
            >
              <PopupWrapper
                isSearch={true}
                handleCloseSearch={handleCloseSearch}
                name={'suggestion'}
              >
              <div className="cursor-pointer hover:text-[#DA8E63]">
                <GoSearch
                  size="1.3rem"
                  onClick={() => {
                    handleOpenSearch()
                  }}
                />
              </div>
              {onSearch ? (
                <>
                  <div
                    className={`absolute right-16 top-[100%] z-[110] hidden translate-y-1 rounded-lg bg-white text-black shadow-lg lg:block`}
                  >
                    <form
                      onSubmit={handleSearch}
                      className="relative w-[300px] rounded-lg border-2 border-[#4B3057] outline-none"
                    >
                      <div className="relative">
                        <input
                          type="search"
                          value={search}
                          onChange={handleChangeSearch}
                          autoFocus
                          name="search"
                          autoComplete="off"
                          id="search"
                          placeholder="Search by villa name"
                          className="w-full rounded-lg py-2 pl-4 pr-10 font-poppins"
                        />
                        {search ? (
                          <ul
                            name="search"
                            id="search"
                            className="custom-scrollbar absolute right-0 top-11 flex max-h-52 min-w-full flex-col overflow-y-auto rounded-md bg-white"
                          >
                            {isLoading ? (
                              Array.from({ length: 5 }, (_, i) => i).map((itm, index) => (
                                <>
                                  <li key={index} className="flex items-center gap-2 px-4 py-2">
                                    <span className="h-6 w-full animate-pulse rounded-md bg-gray-400" />
                                  </li>
                                  {index + 1 !== villas.length && <hr />}
                                </>
                              ))
                            ) : villas.length ? (
                              villas?.map((villa, index) => (
                                <>
                                  <li
                                    key={villa.id}
                                    onClick={e => handleClickElasticSearch(e, villa.name)}
                                    className={`flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-200 ${index === 0 ? 'rounded-t-md' : index + 1 === villas.length && 'rounded-b-md'}`}
                                    title={villa.name}
                                  >
                                    <span className="line-clamp-1">{villa.name}</span>
                                  </li>
                                  {index + 1 !== villas.length && <hr />}
                                </>
                              ))
                            ) : (
                              <li className="flex cursor-default items-center gap-2 px-4 py-2">
                                <span className="line-clamp-1">
                                  {lang &&
                                    currentLang.find(itm => itm.key === lang).data.no_data_found}
                                </span>
                              </li>
                            )}
                          </ul>
                        ) : (
                          ''
                        )}
                      </div>
                      <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2">
                        <BiSearch size={'20px'} className="text-black" />
                      </button>
                    </form>
                  </div>
                  <div
                    className={`absolute left-0 top-[100%] h-screen w-full ${onSearch ? 'block' : 'hidden'}`}
                    onClick={() => setOnSearch(false)}
                  />
                </>
              ) : (
                ''
              )}
              </PopupWrapper>
              <div
                className={`relative ${
                  lang === 'zh' || lang === 'ko' || lang === 'en' || lang === 'ja' ? 'ml-5' : 'ml-3'
                } flex items-center`}
              >
                <button
                  className="justify-center hover:text-[#DA8E63]"
                  onClick={() => setShow(!show)}
                >
                  {show ? (
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <ImMenu className="text-2xl text-[#D9D9D961] hover:text-primary-orange" />
                  )}
                </button>
                <div
                  hidden={!show}
                  className="absolute -right-5 top-9 z-[999] w-60 transform"
                  onMouseLeave={() => setShow(false)}
                >
                  <div className="h-full rounded-xl bg-white py-4 shadow-md shadow-gray-500">
                    <nav className="grid gap-2 gap-y-3 px-5 font-poppins text-[12px] font-medium not-italic text-[#7C7C7C]">
                      <div className="flex items-center gap-2">
                        <Image
                          loading="lazy"
                          src="/asset/icon-contact.webp"
                          alt="Gambar"
                          width={14}
                          height={14}
                        />
                        <Link href={`/contact-us?lang=${query.lang}&currency=${query.currency}`}>
                          <a
                            className={`uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                              'contact',
                            )}`}
                            onClick={() => setShow(false)}
                          >
                            {lang && currentLang.find(itm => itm.key === lang).data.contact_us}
                          </a>
                        </Link>
                      </div>
                      <hr />
                      <div className="flex items-center gap-2">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-faq.webp"
                          alt="Gambar"
                          width={14}
                          height={14}
                        />
                        <Link href={`/faq?lang=${query.lang}&currency=${query.currency}`}>
                          <a
                            className={`uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                              'faq',
                            )}`}
                            onClick={() => setShow(false)}
                          >
                            {lang && currentLang.find(itm => itm.key === lang).data.faq}
                          </a>
                        </Link>
                      </div>
                      <hr />
                      {/* COMING SOON FEATURE - fitur untuk menampilkan media yang meliput Villa Bali Paradise */}
                      <div className="flex items-center gap-2">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-pres.webp"
                          alt="Gambar"
                          width={14}
                          height={14}
                        />
                        <button
                          className={`capitalize hover:text-[#DA8E63] ${router.pathname.includes(
                            'media',
                          )}`}
                          onClick={scrollToMedia}
                        >
                          {lang && currentLang.find(itm => itm.key === lang).data.press}
                        </button>
                      </div>
                      <hr />
                      <div className="flex items-center gap-2">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-blog.webp"
                          alt="Gambar"
                          width={14}
                          height={14}
                        />
                        <Link href={`/blogs?lang=${query.lang}&currency=${query.currency}`}>
                          <a
                            className={`hover:text-[#DA8E63] ${router.pathname.includes('blog')}`}
                            onClick={() => setShow(false)}
                          >
                            {lang && currentLang.find(itm => itm.key === lang).data.blogs}
                          </a>
                        </Link>
                      </div>
                      <hr />
                      <div className="flex items-center gap-2">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-tremofuse.webp"
                          alt="Gambar"
                          width={14}
                          height={14}
                        />
                        <Link href={`/terms-of-use`}>
                          <a
                            className={`hover:text-[#DA8E63] ${router.pathname.includes('term')}`}
                            onClick={() => setShow(false)}
                          >
                            {lang && currentLang.find(itm => itm.key === lang).data.t_o_u}
                          </a>
                        </Link>
                      </div>
                      <hr />
                      <div className="flex items-center gap-2">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-privacy.webp"
                          alt="Gambar"
                          width={14}
                          height={14}
                        />
                        <Link href={`/privacy?lang=${query.lang}&currency=${query.currency}`}>
                          <a
                            className={`hover:text-[#DA8E63] ${router.pathname.includes(
                              'privacy',
                            )}`}
                            onClick={() => setShow(false)}
                          >
                            {lang && currentLang.find(itm => itm.key === lang).data.privacy}
                          </a>
                        </Link>
                      </div>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex grow items-center justify-end lg:hidden">
          <button
            name="butong"
            className="hover:bg-transparant inline-flex items-center justify-center rounded-md bg-transparent p-2 text-gray-50 hover:text-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-50"
          >
            <Bars3Icon
              onClick={() => setShow(!show)}
              className="h-10 w-10 text-2xl text-[#D9D9D961] hover:text-primary-orange focus:border-none md:h-6 md:w-6"
            />
          </button>
        </div>
        {show && (
          <div className="absolute inset-x-0 top-0 z-[110] origin-top-right transform p-2 transition lg:hidden">
            <div className="divide-transparant divide-y-2 rounded-lg bg-gray-50 shadow-lg ring-1 ring-white ring-opacity-5">
              <div className="px-5 pb-6 pt-5">
                <div className="flex items-center justify-end">
                  <div className="-mr-2">
                    <button
                      name="butong"
                      className="inline-flex items-center justify-center rounded-md bg-gray-100 p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                    >
                      <XMarkIcon className="h-6 w-6" onClick={() => setShow(false)} />
                    </button>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex items-center justify-center gap-4 pb-2">
                    <PopupWrapper setOpen={setCurrOpen} name={'currency'}>
                      <div className="relative">
                        <button
                          onClick={handleClickCurr}
                          className="flex h-7 w-[74px] items-center justify-between rounded-full border border-primary-light-gray-2 bg-white pl-4 pr-2"
                        >
                          <p className="font-inter text-base font-light text-primary-gray">
                            {choosenCurr}
                          </p>
                          <BiChevronDown className="text-base text-primary-gray" />
                        </button>
                        {currOpen && (
                          <div className="absolute right-0 top-7 z-[999] flex w-20 flex-col bg-white shadow-md shadow-black">
                            {currencies.map((item, index) => (
                              <div
                                className="h-full w-full cursor-pointer px-2 py-1 text-sm text-primary-gray hover:bg-gray-300"
                                onClick={() => handleChangeCurrency(item)}
                                key={index}
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </PopupWrapper>
                    {/* <div className="text-[#7C7C7C] text-[16px] font-inter font-light ">
                      <select
                        value={choosenCurr}
                        onChange={handleChangeCurrency}
                        className="rounded-full pl-1 pb-1 pt-1 pr-2 bg-white border border-primary-light-gray-2"
                        name="currency"
                        id="currency"
                      >
                        <option value="IDR">IDR</option>
                        <option value="EUR">EUR</option>
                        <option value="USD">USD</option>
                        <option value="GPB">GPB</option>
                        <option value="AUD">AUD</option>
                      </select>
                    </div> */}
                    <PopupWrapper setOpen={setLangOpen} name={'language'}>
                      <div
                        className="relative"
                        // onMouseLeave={() => setLangOpen(false)}
                      >
                        <button
                          onClick={handleClickLang}
                          className="flex h-7 w-[74px] items-center justify-between rounded-full border border-primary-light-gray-2 bg-white pl-4 pr-2"
                        >
                          <div className="h-3 w-6">
                            <Image
                              // loader={() => <SkeletonLoading />}

                              loading="lazy"
                              src={`/icons/flags/${choosenLang}.webp`}
                              layout="responsive"
                              width={2.5}
                              height={1.5}
                              alt="flag"
                            />
                          </div>
                          <BiChevronDown className="text-base text-black" />
                        </button>
                        {langOpen && (
                          <div className="absolute right-0 top-7 z-[999] flex w-max flex-col bg-white shadow-md shadow-black">
                            {langs.map((item, index) => (
                              <div
                                className="flex h-full w-full cursor-pointer items-center gap-2 px-2 py-2 hover:bg-gray-300"
                                onClick={() => handleChangeLang(item.code)}
                                key={index}
                              >
                                <div className="h-max w-6">
                                  <Image
                                    // loader={() => <SkeletonLoading />}

                                    loading="lazy"
                                    src={`/icons/flags/${item.code}.webp`}
                                    width={1}
                                    height={0.7}
                                    layout="responsive"
                                    alt={item}
                                  />
                                </div>
                                <p className="text-sm text-black">{item.name}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </PopupWrapper>
                  </div>
                  {/* mobile view */}
                  <nav className="grid gap-y-3 font-poppins text-[16px] font-medium text-[#7C7C7C]">
                    <form onSubmit={handleSearch} className="relative w-full pr-4">
                      <div className="relative">
                        <input
                          type="search"
                          name="search"
                          value={search}
                          onChange={handleChangeSearch}
                          autoFocus
                          autoComplete="off"
                          id="search"
                          placeholder={
                            lang && currentLang.find(itm => itm.key === lang).data.search
                          }
                          className="w-full rounded-md py-2 pl-3 pr-10"
                        />
                        {search ? (
                          <ul
                            name="search"
                            id="search"
                            className="custom-scrollbar absolute right-0 top-11 z-[99] flex max-h-52 min-w-full flex-col overflow-y-auto rounded-md bg-white shadow-lg"
                          >
                            {isLoading ? (
                              Array.from({ length: 5 }, (_, i) => i).map((itm, index) => (
                                <>
                                  <li key={index} className="flex items-center gap-2 px-4 py-2">
                                    <span className="h-6 w-full animate-pulse rounded-md bg-gray-400" />
                                  </li>
                                  {index + 1 !== villas.length && <hr />}
                                </>
                              ))
                            ) : villas.length ? (
                              villas?.map((villa, index) => (
                                <>
                                  <li
                                    key={villa.id}
                                    onClick={e => handleClickElasticSearch(e, villa.name)}
                                    className={`flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-200 ${index === 0 ? 'rounded-t-md' : index + 1 === villas.length && 'rounded-b-md'}`}
                                    title={villa.name}
                                  >
                                    <span className="line-clamp-1">{villa.name}</span>
                                  </li>
                                  {index + 1 !== villas.length && <hr />}
                                </>
                              ))
                            ) : (
                              <li className="flex cursor-default items-center gap-2 px-4 py-2">
                                <span className="line-clamp-1">
                                  {lang &&
                                    currentLang.find(itm => itm.key === lang).data.no_data_found}
                                </span>
                              </li>
                            )}
                          </ul>
                        ) : (
                          ''
                        )}
                      </div>
                      <button type="submit" className="absolute right-7 top-1/2 -translate-y-1/2">
                        <BiSearch size={'20px'} className="text-black" />
                      </button>
                    </form>
                    {/* <Link
                      className="px-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                      href={`/instant-book?lang=${query.lang}&currency=${query.currency}`}
                    >
                      <a
                        className={`uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                          'instant',
                        )}`}
                      >
                        {lang && currentLang.find(itm => itm.key === lang).data.instant_book}
                      </a>
                    </Link> */}
                    <Link
                      className="px-2"
                      href={`/villas?lang=${query.lang}&currency=${query.currency}`}
                    >
                      <a
                        className={`uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                          'villa',
                        )}`}
                      >
                        {lang && currentLang.find(itm => itm.key === lang).data.all_villas}
                      </a>
                    </Link>
                    <Link
                      className="px-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                      href={`/tours?lang=${query.lang}&currency=${query.currency}`}
                    >
                      <a
                        className={`uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                          'tour',
                        )}`}
                      >
                        {lang && currentLang.find(itm => itm.key === lang).data.tours}
                      </a>
                    </Link>
                    <Link
                      className="px-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                      href={`/service?lang=${query.lang}&currency=${query.currency}`}
                    >
                      <a
                        className={`uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                          'service',
                        )}`}
                      >
                        {lang && currentLang.find(itm => itm.key === lang).data.enhanced_services}
                      </a>
                    </Link>
                    <Link
                      className="px-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                      href={`/about-us?lang=${query.lang}&currency=${query.currency}`}
                    >
                      <a
                        className={`uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                          'about',
                        )}`}
                      >
                        {lang && currentLang.find(itm => itm.key === lang).data.about_us}
                      </a>
                    </Link>
                    <hr />
                    <div className="grid grid-cols-12 items-center hover:text-[#DA8E63]">
                      <div className="col-span-1">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-contact.webp"
                          alt="Gambar"
                          width={16}
                          height={16}
                        />
                      </div>
                      <Link
                        className="pl-4 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                        href={`/contact-us?lang=${query.lang}&currency=${query.currency}`}
                      >
                        <a
                          className={`relative -top-[2.45px] col-span-11 uppercase hover:text-[#DA8E63] ${router.pathname.includes(
                            'contact',
                          )}`}
                        >
                          {lang && currentLang.find(itm => itm.key === lang).data.contact_us}
                        </a>
                      </Link>
                    </div>

                    <div className="grid grid-cols-12 items-center hover:text-[#DA8E63]">
                      <div className="col-span-1">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-faq.webp"
                          alt="Gambar"
                          width={16}
                          height={16}
                        />
                      </div>
                      <Link
                        className="px-2"
                        href={`/faq?lang=${query.lang}&currency=${query.currency}`}
                      >
                        <a
                          className={`relative -top-[2.45px] col-span-11 hover:text-[#DA8E63] ${router.pathname.includes(
                            'faq',
                          )}`}
                        >
                          {lang && currentLang.find(itm => itm.key === lang).data.faq}
                        </a>
                      </Link>
                    </div>
                    {/* COMING SOON FEATURE - fitur untuk menampilkan media yang meliput Villa Bali Paradise */}
                    <div className="grid grid-cols-12 items-center hover:text-[#DA8E63]">
                      <div className="col-span-1">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-pres.webp"
                          alt="Gambar"
                          width={16}
                          height={16}
                        />
                      </div>
                      <button onClick={scrollToMedia}>
                        <a
                          className={`relative -top-[2.45px] col-span-11 hover:text-[#DA8E63] ${router.pathname.includes(
                            'media',
                          )}`}
                        >
                          {lang && currentLang.find(itm => itm.key === lang).data.press}
                        </a>
                      </button>
                    </div>

                    <div className="grid grid-cols-12 items-center hover:text-[#DA8E63]">
                      <div className="col-span-1">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-blog.webp"
                          alt="Gambar"
                          width={16}
                          height={16}
                        />
                      </div>
                      <Link
                        className="px-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                        href={`/blogs?lang=${query.lang}&currency=${query.currency}`}
                      >
                        <a
                          className={`relative -top-[2.45px] col-span-11 hover:text-[#DA8E63] ${router.pathname.includes(
                            'blog',
                          )}`}
                        >
                          {lang && currentLang.find(itm => itm.key === lang).data.blogs}
                        </a>
                      </Link>
                    </div>
                    <div className="grid grid-cols-12 items-center hover:text-[#DA8E63]">
                      <div className="col-span-1">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-tremofuse.webp"
                          alt="Gambar"
                          width={16}
                          height={16}
                        />
                      </div>
                      <Link
                        className="px-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                        href={`/terms-of-use?lang=${query.lang}&currency=${query.currency}`}
                      >
                        <a
                          className={`relative -top-[2.45px] col-span-11 hover:text-[#DA8E63] ${router.pathname.includes(
                            'term',
                          )}`}
                        >
                          {lang && currentLang.find(itm => itm.key === lang).data.t_o_u}
                        </a>
                      </Link>
                    </div>

                    <div className="grid grid-cols-12 items-center hover:text-[#DA8E63]">
                      <div className="col-span-1">
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          src="/asset/icon-privacy.webp"
                          alt="Gambar"
                          width={16}
                          height={16}
                        />
                      </div>
                      <Link
                        className="px-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
                        href={`/privacy?lang=${query.lang}&currency=${query.currency}`}
                      >
                        <a
                          className={`relative -top-[2.45px] col-span-11 hover:text-[#DA8E63] ${router.pathname.includes(
                            'privacy',
                          )}`}
                        >
                          {lang && currentLang.find(itm => itm.key === lang).data.privacy}
                        </a>
                      </Link>
                    </div>
                    <div className="flex w-full items-center justify-center gap-4">
                      <a
                        href="https://www.instagram.com/villabaliparadise/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="pt-0.5 hover:text-[#DA8E63]">
                          <SlSocialInstagram size="1.1rem" href="#" />
                        </div>
                      </a>
                      <a
                        href="https://wa.me/6281957117788?text=Hello%20VBP,%20I'm%20in%20need%20of%20help%20or%20advice"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="hover:text-[#DA8E63]">
                          <PiWhatsappLogoLight size="1.4rem" />
                        </div>
                      </a>
                    </div>
                  </nav>
                  {/* end mobile view */}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Navbar
