import Footer from '@/components/Footer'
import Header from '@/components/Header'
import CardTour from '@/components/card/cardTour'
import { SortDropdown, UniversalDropdown } from '@/components/utils/dropdown'
import axios from 'axios'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { GoSearch } from 'react-icons/go'
import Slider from 'react-slick'
import ReactPaginate from 'react-paginate'
import { currentLang } from '@/language/language'
import MultiLang from '../../language/pages/lang-tours'

// getServerSideProps arrow function
export async function getServerSideProps(context) {
  const props = {
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    data: [],
    collections: [],
    raw: null,
    collection_id: context.query && context.query.collections ? context.query.collections : '',
  }

  await axios
    .get(
      `${process.env.base_url}/tours-and-activities?limit=10&lang=${props.lang}${
        props.currency != 'IDR' ? `&currency=${props.currency}` : ''
      }${props.collection_id ? `&collection_ids[]=${props.collection_id}` : ''}`,
      {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        },
      },
    )
    .then(res => {
      props.data = res.data.data
      props.raw = res.data
    })
    .catch(err => {
      props.data = []
      console.log('err', err)
    })

  await axios
    .get(`${process.env.base_url}/collections?type=tour&lang=${props.lang}`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => {
      props.collections = res.data
    })
    .catch(err => {
      props.collections = []
      console.log('err', err)
    })

  return { props } // will be passed to the page component as props
}

function Tour(props) {
  const router = useRouter()
  const [tours, setTours] = useState(props.data ? props.data : null)
  const [raw, setRaw] = useState(props.raw ?? null)
  const [collections, setCollections] = useState(props.collections ?? null)
  const [page, setPage] = useState(0)
  const [lang, setLang] = useState(props.lang ?? 'en')
  const [curr, setCurr] = useState(props.currency ?? 'IDR')
  const [isLoad, setIsLoad] = useState(false)
  const [filter, setFilter] = useState({
    collections: {
      id: props.collection_id ? props.collection_id : '',
      name: props.collection_id
        ? props.collections.data.find(itm => parseInt(itm.id) === parseInt(props.collection_id))
            .name
        : '',
    },
    sortPrice: {
      value: '',
      name: '',
    },
  })
  const baseUrl = `${process.env.base_url}/tours-and-activities`

  const images = [
    'Tour-cover1.webp',
    'Tour-cover2.webp',
    'Tour-cover3.webp',
    'Tour-cover4.webp',
    'Tour-cover5.webp',
  ]

  const slickSettings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 3000,
    autoplaySpeed: 2000,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
  }

  useEffect(() => {
    if (lang === '') {
      const lang = window.localStorage.getItem('lang')
      setLang(lang)
    }
    if (curr === '') {
      const curr = window.localStorage.getItem('currency')
      setCurr(curr)
    }
  }, [lang, curr])

  const refetchData = async url => {
    await axios
      .get(url, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        },
      })
      .then(res => {
        let pages = page
        if (res.data.data.length) pages = res.data.meta.current_page
        setIsLoad(false)
        setPage(pages)
        setTours(res.data.data)
        setRaw(res.data)
      })
      .catch(err => {
        setTours([])
        setRaw(null)
        console.log('err', err)
      })
  }

  const makeQuery = query => {
    return `&lang=${lang}${curr !== 'IDR' ? `&currency=${curr}` : ''}${
      query.collection ? '&collection_ids[]=' + query.collection : ''
    }${query.price ? '&sort_by_rate=' + query.price : ''}`
  }

  const handleSearch = () => {
    setIsLoad(true)
    refetchData(
      `${baseUrl}?limit=10${makeQuery({
        collection: filter.collections.id,
        price: filter.sortPrice.value,
      })}`,
    )
  }

  const handlePaginate = async (key, num) => {
    let temp = num ? parseInt(num) : key === 'next' ? page + 1 : page - 1
    document.getElementById('section').scrollIntoView({ behavior: 'smooth' })
    setIsLoad(true)
    refetchData(
      `${baseUrl}?limit=10&page=${temp}${makeQuery({
        collection: filter.collections.id,
        price: filter.sortPrice.value,
      })}`,
    )
  }

  const handleChangeLocation = (e, id, name) => {
    setFilter({
      ...filter,
      collections: {
        id: id,
        name: name,
      },
    })
  }

  const handleChangePrice = (e, value, name) => {
    setFilter({
      ...filter,
      sortPrice: {
        value: value,
        name: name,
      },
    })
  }

  useEffect(() => {
    function fetchData() {
      if (!tours.length) {
        axios
          .get(
            `${process.env.base_url}/tours-and-activities?limit=10&lang=${props.lang}${
              props.currency != 'IDR' ? `&currency=${props.currency}` : ''
            }`,
            {
              headers: {
                'Access-Control-Allow-Origin': '*',
                'Content-Type': 'application/json',
              },
            },
          )
          .then(res => {
            let pages = page
            if (res.data.data.length) pages = res.data.meta.current_page
            setIsLoad(false)
            setPage(pages)
            setTours(res.data.data)
            setRaw(res.data)
          })
          .catch(err => {
            setTours([])
            setRaw(null)
            console.log('err', err)
          })
      }
      if (!collections) {
        axios
          .get(`${process.env.base_url}/collections?type=tour&lang=${props.lang}`, {
            headers: {
              'Access-Control-Allow-Origin': '*',
              'Content-Type': 'application/json',
            },
          })
          .then(res => {
            setCollections(res.data)
          })
          .catch(err => {
            setCollections([])
            console.log('err', err)
          })
      }
    }
    return fetchData()
  }, [])

  useEffect(() => {
    if (tours?.length) setPage(raw.meta.current_page)
  }, [tours])

  const langValue = MultiLang.find(item => item[props.lang])?.[props.lang]

  return (
    <>
      <Header />
      <div className="overflow-x-hidden">
        <Slider {...slickSettings}>
          {images.map((item, index) => (
            <>
              <div
                style={{
                  backgroundImage: `url('/asset/${item}')`,
                  transition: 'background-image 2s ease-in-out',
                }}
                key={index}
                className="sm:bg-cover md:bg-cover h-[250px] sm:h-[350px] lg:h-screen w-full bg-cover bg-center relative transition duration-2000 ease-in-out transform"
              ></div>
            </>
          ))}
        </Slider>
        <div className="text-center pb-10 px-4 lg:px-16">
          <div className="text-4xl md:text-5xl font-inter md:grid md:grid-cols-12 flex flex-col md:gap-0 gap-6 bg-white w-full h-auto py-14 md:px-10 px-6">
            <div className="col-span-4 h-full flex md:justify-center justify-center items-center">
              <h1
                className={`text-[30px] sm:text-[40px] lg:text-[${
                  props.lang === 'id' || props.lang === 'ru' || props.lang === 'de' ? '3.7' : '3.8'
                }rem] text-primary-orange font-inter font-bold md:text-left sm:text-center lg:text-left`}
                style={{
                  justifyContent: 'justify-content !important',
                  fontWeight: '700',
                  lineHeight: '60.51px',
                  marginLeft: '-10px',
                  width: '80%',
                }}
              >
                {langValue.title}
              </h1>
            </div>
            <div className="col-span-8 h-full flex justify-center items-center">
              <h2
                className="text-lg sm:text-xl lg:text-[25px] text-primary-orange md:flex md:flex-col font-poppins font-medium leading-9 text-center md:text-justify tracking-tighter md:break-word break-word"
                style={{
                  fontWeight: '500',
                  lineHeight: '35px',
                  wordSpacing: '8px',
                  color: '#D37643',
                }}
              >
                <span
                  style={{
                    marginRight: '1vw',
                    lineHeight: '35px',
                    fontWeight: '500',
                    color: '#D37643',
                  }}
                >
                  {langValue.p1}
                </span>
                <div className="pb-5" />
                <span
                  style={{
                    marginRight: '1vw',
                    lineHeight: '35px',
                    fontWeight: '500',
                  }}
                  dangerouslySetInnerHTML={{ __html: langValue.p2 }}
                />

                <div className="pb-5" />
                <span
                  style={{
                    marginRight: '1vw',
                    lineHeight: '35px',
                    fontWeight: '500',
                  }}
                >
                  {langValue.p3}
                </span>
              </h2>
            </div>
          </div>
        </div>
        <div className="xl:container mx-auto px-4 md:px-12">
          <div className="relative flex md:flex-row flex-col md:justify-between md:gap-[21px] gap-4 mx-auto bg-white items-center h-full md:h-[69px] sm:w-full md:full lg:w-[907px] py-[15px] px-[24px] mt-12">
            <div className="absolute -top-36" id="section" />
            <p className=" sm:text-sm md:text-lg font-poppins font-normal text-[#7C7C7C] text-center w-auto">
              {langValue.filter.f1}
            </p>
            <div className="md:w-[254px] w-full">
              <UniversalDropdown
                lang={props.lang}
                data={collections?.data}
                name={'collection-no-all'}
                value={filter.collections.name}
                onClick={(e, id, name) => handleChangeLocation(e, id, name)}
                buttonStyle={
                  'font-poppins pl-2 py-1 text-start w-full pr-8 border outline-none text-primary-light-gray-2 border-primary-light-gray-2 h-[36px]'
                }
                placeholder={`${
                  props.lang && currentLang.find(itm => itm.key === props.lang).data.tours
                }`}
                className={'bg-white'}
              />
            </div>
            <div className="md:w-[254px] w-full">
              <UniversalDropdown
                lang={props.lang}
                data={[
                  { value: 'desc', name: 'High to low' },
                  { value: 'asc', name: 'Low to high' },
                ]}
                name={'price'}
                value={filter.sortPrice.name}
                onClick={(e, id, name) => handleChangePrice(e, id, name)}
                buttonStyle={
                  'font-poppins pl-2 py-1 text-start w-full pr-8 border outline-none text-primary-light-gray-2 border-primary-light-gray-2 h-[36px]'
                }
                placeholder={`${
                  props.lang && currentLang.find(itm => itm.key === props.lang).data.price
                }`}
                className={'bg-white'}
              />
            </div>
            <button
              onClick={handleSearch}
              className="flex bg-[#D37643] font-poppins max-sm:hidden hover:bg-[#dd7b46] text-white w-full md:w-[139px] text-[16px] font-medium py-2 px-4 rounded pl-8 pr-8 items-center justify-center gap-1 "
            >
              <GoSearch size="1.1rem" />
              {langValue.filter.btnSearch}
            </button>

            <button
              onClick={handleSearch}
              className="flex bg-[#D37643] font-poppins sm:hidden hover:bg-[#dd7b46] text-white w-full md:w-[139px] text-[16px] font-medium py-2 px-4 rounded pl-8 pr-8 items-center justify-center gap-1 "
            >
              <GoSearch size="1.1rem" />
              {langValue.filter.btnSearch}
            </button>
          </div>
          <div className="mt-12">
            <p className=" text-[#A3A3A3] font-poppins text-[15px] font-light">
              {langValue.content.c1} {raw && raw.meta?.from} - {raw && raw.meta?.to}&nbsp;
              {langValue.content.c2}&nbsp; {raw && raw.meta?.total} {langValue.content.c3}
            </p>
            <div className="mt-4">
              {isLoad ? (
                <div className="my-20 spinner"></div>
              ) : tours?.length ? (
                tours?.map((item, index) => (
                  <CardTour
                    key={index}
                    currency={curr}
                    data={item}
                    router={router}
                    page={'tours'}
                  />
                ))
              ) : (
                <p className="text-primary-light-gray text-base text-center w-full">
                  No tours found.
                </p>
              )}
            </div>
            {tours && tours?.length ? (
              <div className="flex items-end justify-end max-md:justify-center py-6 md:py-12 px-4 md:px-10 gap-2">
                <ReactPaginate
                  previousClassName="prev-button-wrapper"
                  previousLabel={''}
                  previousLinkClassName="prev-button"
                  nextClassName="next-button-wrapper"
                  nextLabel={''}
                  nextLinkClassName="next-button"
                  pageLinkClassName={`flex justify-center page bg-white items-center text-sm text-primary-light-gray rounded-sm md:w-8 md:h-8 w-7 h-7 hover:bg-slate-300 cursor-pointer`}
                  className="flex flex-row gap-2 paginate"
                  pageCount={raw?.meta?.total / 10}
                  breakLabel="..."
                  breakLinkClassName="flex justify-center items-end w-7 h-8"
                  pageRangeDisplayed={3}
                  renderItem={item => <li key={item}>{item}</li>}
                  page={page}
                  onPageChange={newPage => handlePaginate('', newPage.selected + 1)}
                />
              </div>
            ) : (
              ''
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Tour
