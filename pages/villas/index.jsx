import CardVilla from '@/components/card/cardVilla'
import React, { useState, useEffect } from 'react'
import { AiOutlineSearch } from 'react-icons/ai'
import Image from 'next/image'
import Popup from '@/components/utils/PopupAdvanced'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Link from 'next/link'
import Slider from 'react-slick'
import { GuestDropdown, SortDropdown, UniversalDropdown } from '@/components/utils/dropdown'
import axios from 'axios'
import PopupWrapper from '@/components/modal/PopupWrapper'
import { currentLang } from '@/language/language'
import { useRouter } from 'next/router'
import parse from 'html-react-parser'
import ReactPaginate from 'react-paginate'

export async function getServerSideProps(context) {
  const props = {
    params: context.query,
    adults: context.query && context.query.adults ? context.query.adults : 0,
    childrens: context.query && context.query.childrens ? context.query.childrens : 0,
    villas: [],
    features: [],
    advance:
      context.query && context.query.advance ? context.query.advance.split(',').map(Number) : null,
    advance_id: null,
    name: context.query && context.query.name ? context.query.name : null,
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    bedrooms: context.query && context.query.bedrooms ? context.query.bedrooms : null,
  }
  await axios
    .get(
      `${process.env.base_url}/villas?limit=10&type_villa=all&lang=${props.lang}${
        props.currency != 'IDR' ? `&currency=${props.currency}` : ''
      }${props.params?.collections ? `&collection_ids[]=${props.params.collections}` : ''}${
        props.params?.location ? `&location_slug=${props.params.location}` : ''
      }${props.name ? `&name=` + props.name : ''}`,
      {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        },
      },
    )
    .then(res => {
      if (res.data.status) {
        props.villas = res.data
      } else {
        props.villas = null
      }
    })
    .catch(err => {
      props.villas = null
    })

  await axios
    .get(`${process.env.base_url}/locations`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => {
      props.location = res.data
    })
    .catch(err => (props.location = JSON.parse(JSON.stringify(err))))

  await axios
    .get(`${process.env.base_url}/collections`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => {
      props.collection = res.data
    })
    .catch(err => (props.collection = JSON.parse(JSON.stringify(err))))

  await axios
    .get(`${process.env.base_url}/advance-features?lang=${props.lang}&limit=20`)
    .then(res => {
      const datas = res.data.data
      props.features = datas
    })
    .catch(err => {
      props.data = undefined
    })

  return { props }
}

function AllVillas(props) {
  const router = useRouter()
  const [lang, setLang] = useState('')
  const baseUrl = `${process.env.base_url}/villas`
  const [locations, setLocations] = useState(
    props.location?.status === true ? props.location.data : [],
  )
  const [collections, setCollections] = useState(
    props.collection?.status === true ? props.collection.data : [],
  )
  const [filter, setFilter] = useState({
    location: {
      slug: props.params?.location ? props.params.location : '',
      name: props.params?.location
        ? props.location.data.find(itm => itm.location_slug === props.params.location).location_name
        : '',
    },
    collection: {
      id: props.params?.collections ? props.params.collections : '',
      name: props.params?.collections
        ? props.collection.data.find(itm => parseInt(itm.id) === parseInt(props.params.collections))
            .name
        : '',
    },
    guest: {
      adults: props.params?.adults ? JSON.parse(props.params.adults) : 0,
      childrens: props.params?.childrens ? JSON.parse(props.params.childrens) : 0,
      infants: props.params?.infants ? JSON.parse(props.params.infants) : 0,
    },
    requiredRoom: props.params?.bedrooms ? JSON.parse(props.params.bedrooms) : null,
    name: props.name ?? '',
    sortPrice: '',
    sortBedroom: '',
    sortGuest: '',
    features: props.advance ? props.advance : [],
  })
  const [villas, setVillas] = useState(props.villas?.status === true ? props.villas : undefined)
  const [isPopupVisible, setIsPopupVisible] = useState(false)
  const [isLoad, setIsLoad] = useState(false)
  const [page, setPage] = useState(0)
  const [refetch, setRefetch] = useState(false)
  const [reset, setReset] = useState(false)
  const [total, setTotal] = useState(0)

  const handleButtonClick = () => {
    setIsPopupVisible(!isPopupVisible)
  }

  const handleChangeFeatures = id => {
    if (filter.features.includes(id)) {
      // Jika checkbox sudah dipilih, hilangkan dari array
      setFilter({ ...filter, features: filter.features.filter(item => item !== id) })
    } else {
      // Jika checkbox belum dipilih, tambahkan ke array
      setFilter({ ...filter, features: [...filter.features, id] })
    }
  }

  const makeQuery = query => {
    return `&lang=${props.lang}${
      props.currency != 'IDR' ? `&currency=${props.currency}` : ''
    }&type_villa=all${query.name ? '&name=' + query.name : ''}${
      query.location ? '&location_slug=' + query.location : ''
    }${query.collection ? '&collection_ids[]=' + query.collection : ''}${
      query.requiredRoom || query.requiredRoom !== 'All Bedrooms'
        ? '&bedrooms=' + query.requiredRoom
        : ''
    }${query.price ? '&sort_by_rate=' + query.price : ''}${
      query.bedroom ? '&sort_by_bedroom=' + query.bedroom : ''
    }${query.guest ? '&sort_by_guest=' + query.guest : ''} ${
      query.features && query.features.length
        ? query.features.map(item => '&feature_ids[]=' + item).join('')
        : ''
    }`
  }

  const filterBedroom = total => {
    return Math.ceil(total / 2)
  }

  const sortByPrice = val => {
    setRefetch(true)
    setFilter({ ...filter, sortPrice: val })
  }

  const sortByBedroom = val => {
    setRefetch(true)
    setFilter({ ...filter, sortBedroom: val })
  }

  const sortByGuest = val => {
    setRefetch(true)
    setFilter({ ...filter, sortGuest: val })
  }

  const handleChangeLocation = (e, slug, name) => {
    setFilter({ ...filter, location: { slug: slug, name: name } })
  }

  const handleChangeCollection = (e, id, name) => {
    setFilter({ ...filter, collection: { id: id, name: name } })
  }

  const handleChangeBedrooms = (e, val) => {
    setFilter({ ...filter, requiredRoom: val })
  }

  const handleChangeGuest = val => {
    const total = val.adults + val.childrens
    const kamarDibutuhkan = filterBedroom(total)
    setFilter({ ...filter, guest: val, requiredRoom: kamarDibutuhkan })
  }

  const searchByName = e => {
    setFilter({ ...filter, name: e.target.value })
  }

  const handleSearch = e => {
    if (e.key === 'Enter') {
      setRefetch(true)
    }
  }

  const handleFilter = () => {
    setRefetch(true)
    window.localStorage.setItem('villas_filter', JSON.stringify(filter))
  }

  const handleReset = e => {
    e.preventDefault()
    window.localStorage.removeItem('villa_filter')
    setRefetch(true)
    setReset(true)
    setFilter({
      location: '',
      collection: '',
      ci: '',
      co: '',
      guest: {
        adults: 0,
        childrens: 0,
        infants: 0,
      },
      requiredRoom: null,
      name: '',
      sortPrice: '',
      sortBedroom: '',
      sortGuest: '',
      features: [],
    })
  }

  const handlePaginate = async (key, num) => {
    let temp = num ? parseInt(num) : key === 'next' ? page + 1 : page - 1
    setIsLoad(true)
    document.getElementById('section').scrollIntoView({ behavior: 'smooth' })
    refetchData(
      `${baseUrl}?limit=10&page=${temp}${makeQuery({
        location: filter.location.slug,
        collection: filter.collection.id,
        requiredRoom: filter.requiredRoom,
        price: filter.sortPrice,
        bedroom: filter.sortBedroom,
        guest: filter.sortGuest,
        name: filter.name,
        features: filter.features,
      })}`,
    )
  }

  const images = [
    {
      image: 'slide1.webp',
      title: 'Villa Castil di Udara',
    },
    {
      image: 'slide2.webp',
      title: 'Villa Madissa',
    },
    {
      image: 'slide3.webp',
      title: 'Villa Gauguin',
    },
    {
      image: 'slide4.webp',
      title: 'Villa Yoga',
    },
    {
      image: 'slide5.webp',
      title: 'Mannao Estate',
    },
  ]

  const slickSettings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 3000,
    autoplaySpeed: 3000,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
  }

  const fetchData = async () => {
    if (!villas) {
      await axios
        .get(
          `${process.env.base_url}/villas?limit=10${makeQuery({
            location: filter.location.slug,
            collection: filter.collection.id,
            requiredRoom: filter.requiredRoom,
            price: filter.sortPrice,
            bedroom: filter.sortBedroom,
            guest: filter.sortGuest,
            features: filter.features,
          })}`,
        )
        .then(res => setVillas(res.data))
        .catch(err => setVillas(err))
    }
  }

  const refetchData = async url => {
    await axios
      .get(url)
      .then(res => {
        let pages = page
        if (res.data.data.length) pages = res.data.meta.current_page
        setRefetch(false)
        setIsLoad(false)
        setPage(pages)
        setTotal(res.data.data.length + villas.data.length)
        setVillas(res.data)
        if (res.data.data.length === 0 && villas.data.length) {
          setTotal(total)
        }
      })
      .catch(err => setVillas(err))
  }

  async function getFilter() {
    if (window.localStorage.getItem('villas_filter')) {
      let data = await JSON.parse(window.localStorage.getItem('villas_filter'))
      setFilter(data)
      setRefetch(true)
    }
  }

  useEffect(() => {
    const data = JSON.parse(window.localStorage.getItem('villa_filter'))
    if (data && props?.advance) {
      let obj = {
        location: {
          slug: data.location.slug,
          name: data.location.name,
        },
        collection: {
          id: data.collection.id,
          name: data.collection.name,
        },
        ci: data.ci,
        co: data.co,
        guest: {
          adults: data.guest.adults,
          childrens: data.guest.childrens,
          infants: data.guest.infants,
        },
        requiredRoom: data.requiredRoom,
        name: data.name,
        sortPrice: data.sortPrice,
        sortBedroom: data.sortBedroom,
        sortGuest: data.sortGuest,
        features: [...data.features],
      }
      obj.features = [parseInt(props.advance)]
      window.localStorage.setItem('villa_filter', JSON.stringify(obj))
    }
  }, [props.advance])

  useEffect(() => {
    if (props.advance) {
      setRefetch(true)
    }
  }, [props.advance])

  useEffect(() => {
    if (window) {
      getFilter()
    }
  }, [])

  useEffect(() => {
    if (refetch === true) {
      setIsLoad(true)
      refetchData(
        `${baseUrl}?limit=10${makeQuery({
          location: filter.location.slug,
          collection: filter.collection.id,
          requiredRoom: filter.requiredRoom,
          price: filter.sortPrice,
          bedroom: filter.sortBedroom,
          guest: filter.sortGuest,
          name: filter.name,
          features: filter.features,
        })}`,
      )
    }
  }, [filter, refetch])

  useEffect(() => {
    if (lang === '') {
      const lang = window.localStorage.getItem('lang')
      setLang(lang)
    }
  }, [lang])

  useEffect(() => {
    // Di sini Anda dapat menghitung jumlah kamar yang dibutuhkan
    const total = filter.guest.adults + filter.guest.childrens
    const kamarDibutuhkan = filterBedroom(total)
    if (total === 0 && props.params?.bedrooms) {
      return
    } else {
      setFilter({ ...filter, requiredRoom: kamarDibutuhkan })
    }
  }, [filter.guest])

  useEffect(() => {
    if (villas && villas.data && villas.data.length !== 0) setPage(villas?.meta.current_page)
    fetchData()
    if (locations.length === 0) {
      axios
        .get(`${process.env.base_url}/locations`, {
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Content-Type': 'application/json',
          },
        })
        .then(res => setLocations(res.data.data))
        .catch(err => console.error('err', err))
    }

    if (collections.length === 0) {
      axios
        .get(`${process.env.base_url}/collections`, {
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Content-Type': 'application/json',
          },
        })
        .then(res => setCollections(res.data.data))
        .catch(err => console.error('err', err))
    }
  }, [villas, locations, collections])

  return (
    <>
      <Header />
      <div className="overflow-x-hidden">
        <Slider {...slickSettings}>
          {images.map((item, index) => (
            <>
              <div
                style={{
                  backgroundImage: `url('/images/${item.image}')`,
                  transition: 'background-image 2s ease-in-out',
                }}
                key={index}
                className="duration-2000 relative h-[250px] w-full transform bg-cover bg-center transition ease-in-out sm:h-[350px] sm:bg-cover md:bg-cover lg:h-screen"
              >
                <div className="absolute bottom-6 right-7 flex h-max w-max items-center justify-center rounded-xl bg-primary-orange px-5 py-2 md:right-14">
                  <p className="font-poppins text-base font-medium text-white md:text-lg">
                    {item.title}
                  </p>
                </div>
              </div>
            </>
          ))}
        </Slider>
        <div className="px-4 pb-10 text-center lg:px-16">
          <div className="flex h-auto w-full flex-col gap-4 bg-white px-8 py-14 font-inter text-4xl md:grid md:grid-cols-12 md:gap-0 md:text-5xl">
            <div className="col-span-4 flex h-full items-center justify-center md:justify-center">
              <h1
                className="text-center font-inter text-[30px] font-bold text-primary-orange sm:text-[40px] lg:text-[3.8rem]"
                style={{
                  textAlign: 'center !important',
                  justifyContent: 'justify-content !important',
                  fontWeight: '700',
                  lineHeight: '60.51px',
                }}
              >
                {lang && currentLang.find(itm => itm.key === lang).data.all_villas}
              </h1>
            </div>
            <div className="col-span-8 flex h-full items-center justify-center">
              <div
                className="md:break-word break-word text-center font-poppins text-lg text-primary-orange sm:text-xl md:flex md:flex-col md:text-justify lg:text-[23px]"
                style={{
                  paddingRight: '3.5vw',
                  fontWeight: '500',
                  lineHeight: '35px',
                  marginLeft: '2vw',
                  marginRight: '-2vw',
                  hyphens: 'auto',
                }}
              >
                {parse(
                  lang && currentLang.find(itm => itm.key === lang).data.all_villas_subheading,
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="container relative mx-auto px-4 lg:px-8">
          <div id="section" className="absolute -top-32" />
          <div className="flex grid-cols-4 flex-col gap-5 lg:grid">
            {/* name */}
            <div className="relative col-span-1 flex h-[auto] w-full items-center justify-center rounded-none bg-white p-2">
              <AiOutlineSearch className="absolute left-6 top-1/2 mr-2 h-6 w-6 -translate-y-1/2 text-gray-400" />
              <input
                value={filter.name}
                onChange={searchByName}
                onKeyDown={handleSearch}
                type="Search"
                placeholder={
                  lang && currentLang.find(itm => itm.key === lang).data.search_villa_name
                }
                className="h-10 w-full pl-16 pr-2 text-start font-poppins outline-none"
              />
            </div>
            <div className="col-span-3 flex w-full flex-col items-center justify-center gap-2 bg-white px-6 py-3 text-gray-400 md:flex-row md:gap-[0.5vw]">
              <div className="w-full md:w-[70%]">
                <div className="flex w-full flex-col gap-2 md:flex-row md:items-center md:gap-[0.5vw]">
                  {/* location */}
                  <div className="w-full md:w-[27%]">
                    <UniversalDropdown
                      lang={lang}
                      data={locations}
                      name={'location'}
                      value={filter.location.name}
                      onClick={(e, slug, name) => handleChangeLocation(e, slug, name)}
                      buttonStyle={
                        'border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light text-start pl-2'
                      }
                      placeholder={lang && currentLang.find(itm => itm.key === lang).data.location}
                      className={'bg-white'}
                    />
                  </div>
                  {/* bedroom */}
                  <div className="w-full md:w-[26%]">
                    <UniversalDropdown
                      lang={lang}
                      data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]}
                      name={'bedroom'}
                      value={filter.requiredRoom}
                      onClick={(e, val) => handleChangeBedrooms(e, val)}
                      buttonStyle={
                        'text-start border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light text-start pl-2'
                      }
                      placeholder={lang && currentLang.find(itm => itm.key === lang).data.bedrooms}
                      className={'bg-white'}
                    />
                  </div>
                  {/* guest */}
                  <div className="w-full md:w-[19%]">
                    <GuestDropdown
                      adult={filter.guest.adults}
                      child={filter.guest.childrens}
                      infant={filter.guest.infants}
                      reset={reset}
                      setReset={setReset}
                      onChange={val => handleChangeGuest(val)}
                      buttonStyle={
                        'text-start border border-primary-light-gray-2 outline-none h-10 w-full font-poppins text-sm font-light pl-2'
                      }
                      placeholderStyle={'text-primary-light-gray-3'}
                      placeholder={lang && currentLang.find(itm => itm.key === lang).data.guests}
                      className={'bg-white'}
                    />
                  </div>
                  {/* collection */}
                  <div className="w-full md:w-[28%]">
                    <UniversalDropdown
                      lang={lang}
                      data={collections}
                      name={'collection'}
                      value={filter.collection.name}
                      onClick={(e, id, name) => handleChangeCollection(e, id, name)}
                      buttonStyle={
                        'text-start border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light pl-2'
                      }
                      placeholder={
                        lang && currentLang.find(itm => itm.key === lang).data.collections
                      }
                      className={'bg-white'}
                    />
                  </div>
                </div>
              </div>
              {/* button */}
              <div className="w-full font-poppins md:w-[30%]">
                <div className="flex w-full flex-col items-center gap-2 md:flex-row md:items-center md:gap-[0.5vw]">
                  <div className="relative w-full">
                    <PopupWrapper setOpen={setIsPopupVisible} name={'advanced'}>
                      <button
                        className="flex h-[36px] w-full items-center justify-center gap-1 rounded-md bg-[#D37643] font-poppins text-sm text-white hover:bg-gray-400 md:w-[145px]"
                        onClick={handleButtonClick}
                      >
                        <Image
                          // loader={() => <SkeletonLoading />}

                          loading="lazy"
                          width={17}
                          height={17}
                          src="/icons/advance.webp"
                          alt="icons-advance"
                        />
                        {lang && currentLang.find(itm => itm.key === lang).data.advanced}
                      </button>
                      {isPopupVisible && (
                        <Popup
                          data={props.features}
                          checkboxes={filter.features}
                          onCheckboxChange={handleChangeFeatures}
                          onClose={() => setIsPopupVisible(false)}
                        />
                      )}
                    </PopupWrapper>
                  </div>
                  <button
                    onClick={() => handleFilter()}
                    className="my-auto flex h-[36px] w-full items-center justify-center whitespace-nowrap rounded-md bg-[#D37643] font-poppins text-sm font-medium text-white hover:bg-gray-400"
                  >
                    {lang && currentLang.find(itm => itm.key === lang).data.search_villa}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex grid-cols-4 flex-col gap-5 lg:grid">
            <div className="z-0 col-span-1 mt-4 h-max w-full bg-white px-6 py-5 font-poppins text-lg font-normal text-gray-400 md:px-10">
              <p className="pb-2">
                {lang && currentLang.find(itm => itm.key === lang).data.sort_by}
              </p>

              <div className="flex flex-col gap-2 pb-2">
                <SortDropdown
                  name={lang && currentLang.find(itm => itm.key === lang).data.price}
                  onChoose={val => sortByPrice(val)}
                  value={filter.sortPrice}
                />
                <SortDropdown
                  name={lang && currentLang.find(itm => itm.key === lang).data.number_of_bedrooms}
                  onChoose={val => sortByBedroom(val)}
                  value={filter.sortBedroom}
                />
                <SortDropdown
                  name={lang && currentLang.find(itm => itm.key === lang).data.number_of_guests}
                  onChoose={val => sortByGuest(val)}
                  value={filter.sortGuest}
                />
              </div>
              <button
                className="unselect-text mx-auto block cursor-pointer text-center font-poppins text-sm text-primary-orange hover:underline"
                onClick={handleReset}
              >
                {lang && currentLang.find(itm => itm.key === lang).data.reset_filter}
              </button>
            </div>
            <div className="col-span-3 flex flex-col">
              {villas && villas.data?.length ? (
                <p className="pb-1 pt-4 font-poppins text-base font-light text-[#A3A3A3]">
                  {lang && currentLang.find(itm => itm.key === lang).data.showing}{' '}
                  {villas && villas.meta?.from} - {villas && villas.meta?.to}{' '}
                  {lang && currentLang.find(itm => itm.key === lang).data.of}{' '}
                  {villas && villas.meta?.total}{' '}
                  {lang && currentLang.find(itm => itm.key === lang).data.results}
                </p>
              ) : null}
              <div className="flex flex-col gap-6">
                {isLoad ? (
                  <div className="spinner my-20"></div>
                ) : villas && villas.data?.length ? (
                  villas.data.map((item, index) => (
                    <CardVilla data={item} key={index} router={router} />
                  ))
                ) : (
                  <div className="flex w-full items-center justify-center py-28">
                    <p className="text-lg text-primary-light-gray">No Data Found</p>
                  </div>
                )}
              </div>
              {villas && villas.data?.length ? (
                <div className="flex h-max items-end justify-end gap-2 px-4 py-6 max-md:justify-center md:px-20 md:py-12">
                  <ReactPaginate
                    previousClassName="prev-button-wrapper"
                    previousLabel={''}
                    previousLinkClassName="prev-button"
                    nextClassName="next-button-wrapper"
                    nextLabel={''}
                    nextLinkClassName="next-button"
                    pageLinkClassName={`flex justify-center page bg-white items-center text-sm text-primary-light-gray rounded-sm md:w-8 md:h-8 w-7 h-7 hover:bg-slate-300 cursor-pointer`}
                    className="paginate flex flex-row gap-2"
                    pageCount={villas.meta?.total / 10}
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
      </div>
      <Footer />
    </>
  )
}

export default AllVillas
