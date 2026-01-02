// /* eslint-disable */
import CardVilla from '@/components/card/cardVilla'
import React, { useState, useEffect, useRef } from 'react'
import { AiOutlineSearch } from 'react-icons/ai'
import Popup from '@/components/utils/PopupAdvanced'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Slider from 'react-slick'
import { GuestDropdown, SortDropdown, UniversalDropdown } from '@/components/utils/dropdown'
import PopupWrapper from '@/components/modal/PopupWrapper'
import axios from 'axios'
import Flatpickr from 'react-flatpickr'
import { format, addDays } from 'date-fns'
import { useRouter } from 'next/router'
import parse from 'html-react-parser'
import { currentLang } from '@/language/language'
import { LuCalendarDays } from 'react-icons/lu'
import ReactPaginate from 'react-paginate'
import flatpickr from 'flatpickr'
import SkeletonLoading from '@/components/SkeletonLoading'

export async function getServerSideProps(context) {
  const props = {
    params: context.query,
    adults: context.query && context.query.adults ? context.query.adults : 0,
    childrens: context.query && context.query.childrens ? context.query.childrens : 0,
    villas: [],
    features: [],
    advance: context.query && context.query.advance ? context.query.advance : null,
    advance_id: null,
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    room: 0,
  }
  if (props.adults) {
    let total = JSON.parse(props.adults) + JSON.parse(props.childrens)
    const kamarDibutuhkan = Math.ceil(total / 2)
    props.room = kamarDibutuhkan
  }
  let queryParams =
    props.params &&
    `?limit=10&type_villa=instant_and_manual_instant${
      props.params.location ? `&location_slug=${props.params.location}` : ''
    }${props.params.collections ? `&collection_ids[]=${props.params.collections}` : ''}${
      props.room !== 0 ? `&bedrooms=${props.room}` : ''
    }&lang=${props.lang}${props.currency != 'IDR' ? `&currency=${props.currency}` : ''}`

  await axios
    .get(`${process.env.base_url}/villas?${queryParams}`)
    .then(res => {
      props.villas = res.data
    })
    .catch(err => {
      // props.villas =
    })

  await axios
    .get(`${process.env.base_url}/locations`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => (props.location = res.data))
    .catch(err => (props.location = JSON.parse(JSON.stringify(err))))

  await axios
    .get(`${process.env.base_url}/collections`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => (props.collection = res.data))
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

function InstantBook(props) {
  const router = useRouter()
  const [lang, setLang] = useState(props.lang ? props.lang : 'en')
  const baseUrl = `${process.env.base_url}/villas`
  const [locations, setLocations] = useState(
    props.location?.response?.status === 'success' ? props.location.data : [],
  )
  const [collections, setCollections] = useState(
    props.collection?.response?.status === 'success' ? props.collection.data : [],
  )
  const [isPopupVisible, setIsPopupVisible] = useState(false)
  const [villas, setVillas] = useState(props.villas?.status === true ? props.villas : undefined)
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
    ci: props.params?.checkIn ? new Date(props.params.checkIn) : '',
    co: props.params?.checkOut ? new Date(props.params.checkOut) : '',
    guest: {
      adults: props.params?.adults ? JSON.parse(props.params.adults) : 0,
      childrens: props.params?.childrens ? JSON.parse(props.params.childrens) : 0,
      infants: props.params?.infants ? JSON.parse(props.params.infants) : 0,
    },
    requiredRoom: 0,
    name: '',
    sortPrice: '',
    sortBedroom: '',
    sortGuest: '',
    features: props.advance ? [parseInt(props.advance)] : [],
  })

  const [page, setPage] = useState(0)
  const [refetch, setRefetch] = useState(false)
  const [isLoad, setIsLoad] = useState(false)
  const [total, setTotal] = useState(0)
  const [reset, setReset] = useState(false)
  const minCheckoutDate = filter.ci && addDays(filter.ci, 1)
  const checkInRef = useRef()
  const checkOutRef = useRef()

  const handleButtonClick = () => {
    setIsPopupVisible(!isPopupVisible)
  }

  const handleChangeFeatures = id => {
    if (filter.features && filter.features.includes(id)) {
      // Jika checkbox sudah dipilih, hilangkan dari array
      setFilter({ ...filter, features: filter.features.filter(item => item !== id) })
    } else {
      // Jika checkbox belum dipilih, tambahkan ke array
      setFilter({ ...filter, features: [...filter.features, id] })
    }
  }

  const makeQuery = query => {
    return `&lang=${lang}${
      props.currency != 'IDR' ? `&currency=${props.currency}` : ''
    }&type_villa=instant_and_manual_instant${query.name ? '&name=' + query.name : ''}${
      query.location ? '&location_slug=' + query.location : ''
    }${query.collection ? '&collection_ids[]=' + query.collection : ''}${
      query.requiredRoom || query.requiredRoom !== 'All Bedrooms'
        ? '&bedrooms=' + query.requiredRoom
        : ''
    }${query.price ? '&sort_by_rate=' + query.price : ''}${
      query.bedroom ? '&sort_by_bedroom=' + query.bedroom : ''
    }${
      query.features && query.features.length
        ? query.features.map(item => '&feature_ids[]=' + item).join('')
        : ''
    }`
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

  const handleChangeCI = (selectedDates, dateStr, instance) => {
    setFilter({ ...filter, ci: selectedDates[0] })
  }

  const handleChangeCO = (selectedDates, dateStr, instance) => {
    setFilter({ ...filter, co: selectedDates[0] })
  }

  const handleChangeGuest = val => {
    setFilter({ ...filter, guest: val })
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
    window.localStorage.setItem('instant_filter', JSON.stringify(filter))
  }

  const images = [
    {
      image: 'ibslide1.webp',
      title: 'Sundance Villa',
    },
    {
      image: 'ibslide2.webp',
      title: 'Villa Wolfe',
    },
    {
      image: 'ibslide3.webp',
      title: 'Villa Wolfe',
    },
    {
      image: 'ibslide4.webp',
      title: 'Villa Taramille',
    },
    {
      image: 'ibslide5.webp',
      title: 'Villa Taramille',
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

  const handleReset = () => {
    window.localStorage.removeItem('instant_filter')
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
      requiredRoom: 0,
      name: '',
      sortPrice: '',
      sortBedroom: '',
      sortGuest: '',
    })
  }

  const handlePaginate = async (key, num) => {
    let temp = num ? parseInt(num) : key === 'next' ? page + 1 : page - 1
    setIsLoad(true)
    document.getElementById('section').scrollIntoView({ behavior: 'smooth' })
    refetchData(
      `${baseUrl}?pageSize=10&page=${temp}${makeQuery({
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

  const filterBedroom = jumlahTamu => {
    return Math.ceil(jumlahTamu / 2)
  }

  async function getFilter() {
    if (window.localStorage.getItem('instant_filter')) {
      let data = await JSON.parse(window.localStorage.getItem('instant_filter'))
      setFilter(data)
      setRefetch(true)
    }
  }

  useEffect(() => {
    const formatDateForFlatpickr = date => {
      const day = date.getDate()
      const month = date.getMonth() + 1
      const year = date.getFullYear()

      return `${day < 10 ? '0' + day : day}-${month < 10 ? '0' + month : month}-${year}`
    }
    if (props.params) {
      if (props.params.checkIn) {
        const checkInDate = new Date(props.params.checkIn)
        setFilter({ ...filter, ci: formatDateForFlatpickr(checkInDate) })
      }
      if (props.params.checkOut) {
        const checkOutDate = new Date(props.params.checkOut)
        setFilter({ ...filter, co: formatDateForFlatpickr(checkOutDate) })
      }
    }
  }, [props.params])

  useEffect(() => {
    flatpickr(checkInRef.current, {
      dateFormat: 'd-m-Y',
      minDate: 'today',
      defaultDate: filter.ci,
      onChange: function (selectedDates, dateStr, instance) {
        setFilter({ ...filter, ci: selectedDates[0] })
      },
    })
    flatpickr(checkOutRef.current, {
      dateFormat: 'd-m-Y',
      defaultDate: filter.co,
      minDate: filter.ci ? minCheckoutDate : 'today',
      onChange: function (selectedDates, dateStr, instance) {
        setFilter({ ...filter, co: selectedDates[0] })
      },
    })
  }, [filter, minCheckoutDate])

  useEffect(() => {
    const data = JSON.parse(window.localStorage.getItem('instant_filter'))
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
      obj.features = [...obj.features, parseInt(props.advance)]
      window.localStorage.setItem('instant_filter', JSON.stringify(obj))
    }
  }, [props.advance])

  useEffect(() => {
    if (props.advance) {
      setRefetch(true)
    }
  }, [props.advance])

  useEffect(() => {
    if (window) getFilter()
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
  }, [])

  useEffect(() => {
    // Di sini Anda dapat menghitung jumlah kamar yang dibutuhkan
    const total = filter.guest.adults + filter.guest.childrens
    const kamarDibutuhkan = filterBedroom(total)
    setFilter({ ...filter, requiredRoom: kamarDibutuhkan })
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
                className="sm:bg-cover md:bg-cover h-[250px] sm:h-[350px] lg:h-screen w-full bg-cover bg-center relative transition duration-2000 ease-in-out transform"
              >
                <div className="flex justify-center items-center w-max h-max bg-primary-orange rounded-xl py-2 px-5 absolute bottom-6 md:right-14 right-7">
                  <p className="text-white font-poppins font-medium md:text-lg text-base">
                    {item.title}
                  </p>
                </div>
              </div>
            </>
          ))}
        </Slider>
        <div className="text-center pb-10 px-4 lg:px-16">
          <div className="md:grid md:grid-cols-12 flex flex-col md:gap-0 gap-4 bg-white w-full h-auto py-14 md:px-1 px-8">
            <div className="col-span-4 h-full flex md:justify-center justify-center items-center">
              <h1
                className="text-[30px] sm:text-[40px] lg:text-[3.8rem] text-primary-orange font-inter font-bold text-center md:leading-[60.51px] leading-normal"
                style={{
                  textAlign: 'center !important',
                  justifyContent: 'justify-content !important',
                  fontWeight: '700',
                }}
              >
                {lang && currentLang.find(itm => itm.key === lang).data.instant_book}
              </h1>
            </div>
            <div className="col-span-8 h-full flex justify-center items-center">
              <h2
                className="text-lg sm:text-xl lg:text-[23px] lg:pr-[3.5vw] lg:leading-[35px] text-primary-orange md:flex md:flex-col font-poppins font-medium leading-9 text-center md:text-justify"
                style={{ hyphens: 'auto' }}
              >
                {parse(
                  lang && currentLang.find(itm => itm.key === lang).data.instant_book_subheading,
                )}
              </h2>
            </div>
          </div>
        </div>
        <div className="px-4 lg:px-7 relative container mx-auto">
          <div id="section" className="absolute -top-32" />
          <div className="flex flex-col lg:grid grid-cols-4 gap-5">
            <div className="col-span-1 relative flex items-center justify-center rounded-none p-2 bg-white w-full h-auto">
              <AiOutlineSearch className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 mr-2" />
              <input
                value={filter.name}
                onChange={searchByName}
                onKeyDown={handleSearch}
                type="Search"
                placeholder={
                  lang && currentLang.find(itm => itm.key === lang).data.search_villa_name
                }
                className="font-poppins outline-none text-start pl-16 w-full h-10 bg-white"
              />
            </div>
            <div className="col-span-3 w-full flex md:flex-row flex-col items-center justify-center md:gap-[0.5vw] gap-2 bg-white py-3 px-4 text-gray-400">
              <div className="md:w-[75%] w-full">
                <div className="flex flex-col md:flex-row md:items-center w-full md:gap-[0.5vw] gap-2">
                  {/* location */}
                  <div className="md:w-[21%] w-full">
                    <UniversalDropdown
                      lang={props.lang}
                      data={locations}
                      name={'location'}
                      value={filter.location.name}
                      onClick={(e, slug, name) => handleChangeLocation(e, slug, name)}
                      buttonStyle={
                        'border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light text-start pl-2 pr-6'
                      }
                      placeholder={lang && currentLang.find(itm => itm.key === lang).data.location}
                      className={'bg-white'}
                    />
                  </div>
                  {/* checkin */}
                  <div className="lg:min-w-[22%] min-w-full">
                    {/* <Flatpickr
                      data-enable-time
                      value={filter.ci}
                      onChange={handleChangeCI}
                      options={{ dateFormat: 'd-m-Y', minDate: 'today' }}
                      render={({ defaultValue, value, ...props }, ref) => {
                        return ( */}
                    <div className="relative w-full custom-date-picker hide-calendar-icon">
                      <p className="text-primary-light-gray text-xs absolute -top-2 left-1 px-1 bg-white">
                        {lang && currentLang.find(itm => itm.key === lang).data.checkin}
                      </p>
                      <input
                        className="text-primary-gray !bg-white placeholder:text-primary-light-gray-2 border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light pl-2"
                        type="text"
                        value={filter.ci}
                        id="checkin"
                        ref={checkInRef}
                        placeholder="dd-mm-yyyy"
                      />
                      {!filter.ci && (
                        <span className="absolute top-1/2 -translate-y-1/2 right-2">
                          <LuCalendarDays />
                        </span>
                      )}
                    </div>
                    {/* )
                      }}
                    /> */}
                  </div>
                  {/* checkout */}
                  <div className="lg:min-w-[22%] min-w-full ">
                    {/* <Flatpickr
                      data-enable-time
                      value={filter.co}
                      onChange={handleChangeCO}
                      options={{
                        dateFormat: 'd-m-Y',
                        minDate: filter.ci ? minCheckoutDate : 'today',
                      }}
                      render={({ defaultValue, value, ...props }, ref) => {
                        return ( */}
                    <div className="relative w-full custom-date-picker hide-calendar-icon">
                      <p className="text-primary-light-gray text-xs absolute -top-2 left-1 px-1 bg-white">
                        {lang && currentLang.find(itm => itm.key === lang).data.checkout}
                      </p>
                      <input
                        className="text-primary-gray border !bg-white placeholder:text-primary-light-gray-2 border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light pl-2"
                        type="text"
                        value={filter.co}
                        id="checkout"
                        ref={checkOutRef}
                        placeholder="dd-mm-yyyy"
                      />
                      {!filter.co && (
                        <span className="absolute top-1/2 -translate-y-1/2 right-2">
                          <LuCalendarDays />
                        </span>
                      )}
                    </div>
                    {/* )
                      }}
                    /> */}
                  </div>
                  {/* guest */}
                  <div className="md:w-[14%] w-full">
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
                  <div className="md:w-[21%] w-full">
                    <UniversalDropdown
                      lang={props.lang}
                      data={collections}
                      name={'collection'}
                      value={filter.collection.name}
                      onClick={(e, id, name) => handleChangeCollection(e, id, name)}
                      buttonStyle={
                        'text-start border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light text-start pl-2 pr-6'
                      }
                      placeholder={
                        lang && currentLang.find(itm => itm.key === lang).data.collections
                      }
                      className={'bg-white'}
                    />
                  </div>
                </div>
              </div>
              <div className="md:w-[25%] w-full">
                <div className="flex flex-col md:flex-row md:gap-[0.5vw] gap-2 md:items-center">
                  <div className="relative font-poppins w-full">
                    <PopupWrapper setOpen={setIsPopupVisible} name={'advanced'}>
                      <button
                        className="flex gap-1 bg-[#D37643] hover:bg-gray-400 rounded-md items-center h-[36px] w-full justify-center text-white text-sm"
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
                    className="bg-[#D37643] font-poppins hover:bg-gray-400 rounded-md h-[36px] w-full justify-center flex items-center text-white text-sm font-medium whitespace-nowrap"
                  >
                    {lang && currentLang.find(itm => itm.key === lang).data.search_villa}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:grid grid-cols-4 gap-5">
            <div className="col-span-1 bg-white w-full h-max py-5 px-6 md:px-10 mt-4 font-poppins font-normal text-lg text-gray-400">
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
                className="hover:underline cursor-pointer mx-auto block text-center font-poppins unselect-text text-primary-orange text-sm"
                onClick={handleReset}
              >
                {lang && currentLang.find(itm => itm.key === lang).data.reset_filter}
              </button>
            </div>
            <div className="col-span-3 flex flex-col">
              {villas && villas.data?.length ? (
                <p className="pt-4 pb-1 text-[#A3A3A3] font-poppins font-light text-base">
                  {lang && currentLang.find(itm => itm.key === lang).data.showing}{' '}
                  {villas && villas.meta?.from} - {villas && villas.meta?.to}{' '}
                  {lang && currentLang.find(itm => itm.key === lang).data.of}{' '}
                  {villas && villas.meta?.total}{' '}
                  {lang && currentLang.find(itm => itm.key === lang).data.results}
                </p>
              ) : null}
              <div className="flex flex-col gap-6">
                {isLoad ? (
                  <div className="my-20 spinner"></div>
                ) : villas && villas.data?.length ? (
                  villas.data.map((item, index) => (
                    <CardVilla data={item} key={index} router={router} />
                  ))
                ) : (
                  <div className="w-full py-28 flex justify-center items-center">
                    <p className="text-primary-light-gray text-lg">No Data Found</p>
                  </div>
                )}
              </div>
              {villas && villas.data?.length ? (
                <div className="flex items-end h-max justify-end max-md:justify-center py-6 md:py-12 px-4 md:px-20 gap-2">
                  <ReactPaginate
                    previousClassName="prev-button-wrapper"
                    previousLabel={''}
                    previousLinkClassName="prev-button"
                    nextClassName="next-button-wrapper"
                    nextLabel={''}
                    nextLinkClassName="next-button"
                    pageLinkClassName={`flex justify-center page bg-white items-center text-sm text-primary-light-gray rounded-sm md:w-8 md:h-8 w-7 h-7 hover:bg-slate-300 cursor-pointer`}
                    className="flex flex-row gap-2 paginate"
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

export default InstantBook
