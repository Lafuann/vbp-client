/* eslint-disable */

import { useEffect, useState } from 'react'
import { BiChevronDown } from 'react-icons/bi'
import PopupWrapper from '../modal/PopupWrapper'
import { currentLang } from '@/language/language'

const defaultStyle = 'relative inline-block'

export const UniversalDropdown = props => {
  const { onClick } = props
  const [isOpen, setIsOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState({ id: null, name: '' })

  const toggle = () => setIsOpen(!isOpen)

  const handleItemClick = item => {
    setSelectedItem({ id: item.id, name: item.name })
    setIsOpen(false)
  }

  useEffect(() => {
    document.addEventListener('click', handleClickOutside)

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  })

  const handleClickOutside = e => {
    if (e.target.closest(`.modal-${props.name.toLowerCase().replace(/ /g, '-')}`) === null) {
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* <PopupWrapper setOpen={setIsOpen}> */}
      <div className={`modal-${props.name.toLowerCase().replace(/ /g, '-')} w-full`}>
        <div className={defaultStyle + ' w-full'}>
          <div className="relative" onClick={toggle}>
            <button className={`cursor-pointer ${props.buttonStyle}`}>
              {props.value ? (
                <span className="line-clamp-1 whitespace-nowrap capitalize text-primary-light-gray-3">
                  {props.value}
                </span>
              ) : (
                <span className="line-clamp-1 whitespace-nowrap font-light text-primary-light-gray-3">
                  {props.placeholder}
                </span>
              )}
            </button>
            <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400" />
            {isOpen &&
              (props.name === 'location' ? (
                <div
                  className={`absolute left-0 top-[39px] z-10 flex h-56 w-full list-none flex-col overflow-y-scroll border !border-primary-light-gray-2 bg-white text-primary-light-gray shadow-md shadow-slate-500 md:w-52 ${props.className}`}
                >
                  {!props.isHomepage && (
                    <div
                      className="unselect-text flex cursor-pointer items-center truncate bg-white px-3 py-4 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                      onClick={e => {
                        setIsOpen(false)
                        onClick(e, '', 'All Locations')
                      }}
                    >
                      {props.lang &&
                        currentLang.find(itm => itm.key === props.lang).data.all_location}
                    </div>
                  )}
                  {props.data &&
                    props.data.map((item, i) => (
                      <div
                        className="unselect-text flex cursor-pointer items-center truncate bg-white px-3 py-4 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                        key={i}
                        onClick={e => {
                          setIsOpen(false)
                          onClick(e, item.location_slug, item.location_name)
                        }}
                      >
                        {item.location_name}
                      </div>
                    ))}
                </div>
              ) : props.name === 'collection' ? (
                <div
                  className={`absolute left-0 top-[39px] z-10 flex w-full list-none flex-col border !border-primary-light-gray-2 bg-white text-primary-light-gray shadow-md shadow-slate-500 md:w-52 ${props.className}`}
                >
                  {!props.isHomepage && (
                    <div
                      className="unselect-text flex h-8 cursor-pointer items-center truncate bg-white px-3 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                      onClick={e => {
                        setIsOpen(false)
                        onClick(e, '', 'All Collections')
                      }}
                    >
                      {props.lang &&
                        currentLang.find(itm => itm.key === props.lang).data.all_collection}
                    </div>
                  )}
                  {props.data &&
                    props.data.map((item, i) => (
                      <div
                        className="unselect-text flex h-8 cursor-pointer items-center truncate bg-white px-3 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                        key={i}
                        onClick={e => {
                          setIsOpen(false)
                          onClick(e, item.id, item.name)
                        }}
                      >
                        {item.name}
                      </div>
                    ))}
                </div>
              ) : props.name === 'collection-no-all' ? (
                <div
                  className={`absolute left-0 top-[39px] z-10 flex w-full list-none flex-col border !border-primary-light-gray-2 bg-white text-primary-light-gray shadow-md shadow-slate-500 md:w-52 ${props.className}`}
                >
                  {props.data &&
                    props.data.map((item, i) => (
                      <div
                        className="unselect-text flex h-8 cursor-pointer items-center truncate bg-white px-3 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                        key={i}
                        onClick={e => {
                          setIsOpen(false)
                          onClick(e, item.id, item.name)
                        }}
                      >
                        {item.name}
                      </div>
                    ))}
                </div>
              ) : props.name === 'bedroom' ? (
                <div
                  className={`absolute left-0 top-[39px] z-10 flex h-56 w-full list-none flex-col overflow-y-scroll border !border-primary-light-gray-2 bg-white text-primary-light-gray shadow-md shadow-slate-500 md:w-52 ${props.className}`}
                >
                  <div
                    className="unselect-text flex cursor-pointer items-center truncate bg-white px-3 py-4 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                    onClick={e => {
                      setIsOpen(false)
                      onClick(e, 'All Bedrooms')
                    }}
                  >
                    {props.lang &&
                      currentLang.find(itm => itm.key === props.lang).data.all_bedrooms}
                  </div>
                  {props.data &&
                    props.data.map((item, i) => (
                      <div
                        className="unselect-text flex cursor-pointer items-center truncate bg-white px-3 py-4 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                        key={i}
                        onClick={e => {
                          setIsOpen(false)
                          onClick(e, item)
                        }}
                      >
                        {item}
                      </div>
                    ))}
                </div>
              ) : (
                <div
                  className={`absolute left-0 top-[39px] z-10 flex max-h-56 w-full list-none flex-col overflow-y-auto border !border-primary-light-gray-2 bg-white text-primary-light-gray shadow-md shadow-slate-500 md:w-52 ${props.className}`}
                >
                  <div
                    className="unselect-text flex cursor-pointer items-center truncate bg-white px-3 py-4 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                    onClick={e => {
                      setIsOpen(false)
                      onClick(e, '', 'All')
                    }}
                  >
                    All
                  </div>
                  {props.data &&
                    props.data.map((item, i) => (
                      <div
                        className="unselect-text flex cursor-pointer items-center truncate bg-white px-3 py-4 font-poppins text-sm font-normal text-primary-light-gray hover:bg-slate-300"
                        key={i}
                        onClick={e => {
                          setIsOpen(false)
                          onClick(e, item.value, item.name)
                        }}
                      >
                        {item.name}
                      </div>
                    ))}
                </div>
              ))}
          </div>
        </div>
      </div>
      {/* </PopupWrapper> */}
    </>
  )
}

export const GuestDropdown = props => {
  const { onChange, adult, child, infant, reset, setReset } = props
  const [isOpen, setIsOpen] = useState(false)
  const [guestHover, setGuestHover] = useState(false)
  const [total, setTotal] = useState(null)
  const [error, setError] = useState('')
  const [count, setCount] = useState({
    adults: adult ? adult : null,
    childrens: child ? child : null,
    infants: infant ? infant : null,
  })

  const toggle = e => {
    e.preventDefault()
    setIsOpen(!isOpen)
  }

  const handleIncrease = cat => {
    if (cat === 'adult') {
      setError('')
      let newCount = count.adults + 1
      setCount({ ...count, adults: newCount })
    } else if (cat === 'children') {
      if (count.adults === 0) {
        setError('Please fill adult first')
      } else {
        setError('')
        let newCount = count.childrens + 1
        setCount({ ...count, childrens: newCount })
      }
    } else if (cat === 'infant') {
      if (count.adults === 0) {
        setError('Please fill adult first')
      } else {
        setError('')
        let newCount = count.infants + 1
        setCount({ ...count, infants: newCount })
      }
    }
  }
  const handleDecrease = cat => {
    if (cat === 'adult') {
      let newCount = count.adults - 1
      if (count.adults > 0) setCount({ ...count, adults: newCount })
    } else if (cat === 'children') {
      let newCount = count.childrens - 1
      if (count.childrens > 0) setCount({ ...count, childrens: newCount })
    } else if (cat === 'infant') {
      let newCount = count.infants - 1
      if (count.infants > 0) setCount({ ...count, infants: newCount })
    }
  }

  useEffect(() => {
    if (reset) {
      setCount({
        adults: 0,
        childrens: 0,
        infants: 0,
      })
      setTotal(0)
      setTimeout(() => setReset(false), 500)
    }
  }, [reset])

  useEffect(() => {
    if (adult > 0 || child > 0 || infant > 0) {
      setCount({
        adults: adult,
        childrens: child,
        infants: infant,
      })
    }
  }, [adult, child, infant])

  useEffect(() => {
    if (adult === null || child === null || infant === null) {
      onChange(count)
      setTotal(count.adults + count.childrens + count.infants)
    } else if (count.adults > 0 || count.childrens > 0 || count.infants > 0) {
      onChange(count)
      setTotal(count.adults + count.childrens + count.infants)
    }
  }, [count, adult, child, infant])

  return (
    <PopupWrapper setOpen={setIsOpen} name={'guests'}>
      <div
        onMouseOver={() => setGuestHover(true)}
        onMouseLeave={() => setGuestHover(false)}
        onClick={() => setGuestHover(false)}
        className="relative w-full"
      >
        <div className={`${defaultStyle} w-full`}>
          <div className="relative" onClick={toggle}>
            <button className={`cursor-pointer ${props.buttonStyle}`}>
              {/* <span className="text-black">test</span> */}
              {total > 0 ? (
                <span className="text-primary-gray">{total}</span>
              ) : (
                <p
                  className={`${
                    props.placeholderStyle ? props.placeholderStyle + ' font-light' : 'font-light'
                  }`}
                >
                  {props.placeholder}
                </p>
              )}
            </button>
            <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400" />
          </div>
          {guestHover && isOpen === false ? (
            <div className="absolute right-0 top-11 z-10 h-[104px] w-[384px] border bg-white py-3 pl-4 shadow-sm shadow-gray-500 md:left-0">
              <p className="font-inter text-xs font-medium leading-6">
                The standard occupancy of our villas is 2 guests per room. <br />
                Certain villas allow extra occupants for a fee. <br /> Reach out to us to confirm
                extra guests for your selected villa.
              </p>
            </div>
          ) : (
            isOpen && (
              <div
                className={`absolute left-0 top-9 z-10 flex w-full list-none flex-col gap-2 rounded-xl bg-white px-2 py-5 shadow-md shadow-slate-500 md:w-52 ${props.className}`}
              >
                <div className="flex h-8 w-full items-center justify-between">
                  <p className="font-poppins text-sm font-medium text-primary-gray">Adults</p>
                  <div className="flex items-center gap-1">
                    <div
                      onClick={() => handleDecrease('adult')}
                      className="unselect-text flex lg:h-5 lg:w-5 h-8 w-8 cursor-pointer items-center justify-center rounded-full border-[0.5px] !border-primary-light-gray-2 text-base text-[#2D2D2D] hover:bg-slate-600 hover:text-white active:bg-slate-300"
                    >
                      -
                    </div>
                    <p className="unselect-text text-xs text-primary-light-gray">
                      {count.adults ? count.adults : 0}
                    </p>
                    <div
                      onClick={() => handleIncrease('adult')}
                      className="unselect-text flex lg:h-5 lg:w-5 h-8 w-8 cursor-pointer items-center justify-center rounded-full border-[0.5px] !border-primary-light-gray-2 text-base text-[#2D2D2D] hover:bg-slate-600 hover:text-white active:bg-slate-300"
                    >
                      +
                    </div>
                  </div>
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <div className="flex h-8 w-full items-center justify-between">
                  <div className="flex flex-col font-poppins">
                    <p className="text-sm font-medium text-primary-gray">Childrens</p>
                    <span className="text-xs text-primary-light-gray">Ages 2 - 12</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div
                      onClick={() => handleDecrease('children')}
                      className="unselect-text flex lg:h-5 lg:w-5 h-8 w-8 cursor-pointer items-center justify-center rounded-full border-[0.5px] !border-primary-light-gray-2 text-base text-[#2D2D2D] hover:bg-slate-600 hover:text-white active:bg-slate-300"
                    >
                      -
                    </div>
                    <p className="unselect-text text-xs text-primary-light-gray">
                      {count.childrens ? count.childrens : 0}
                    </p>
                    <div
                      onClick={() => handleIncrease('children')}
                      className="unselect-text flex lg:h-5 lg:w-5 h-8 w-8 cursor-pointer items-center justify-center rounded-full border-[0.5px] !border-primary-light-gray-2 text-base text-[#2D2D2D] hover:bg-slate-600 hover:text-white active:bg-slate-300"
                    >
                      +
                    </div>
                  </div>
                </div>
                <div className="flex h-8 w-full items-center justify-between">
                  <div className="flex flex-col font-poppins">
                    <p className="text-sm font-medium text-primary-gray">Infants</p>
                    <span className="text-xs text-primary-light-gray">Under 2</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div
                      onClick={() => handleDecrease('infant')}
                      className="unselect-text flex lg:h-5 lg:w-5 h-8 w-8 cursor-pointer items-center justify-center rounded-full border-[0.5px] !border-primary-light-gray-2 text-base text-[#2D2D2D] hover:bg-slate-600 hover:text-white active:bg-slate-300"
                    >
                      -
                    </div>
                    <p className="unselect-text text-xs text-primary-light-gray">
                      {count.infants ? count.infants : 0}
                    </p>
                    <div
                      onClick={() => handleIncrease('infant')}
                      className="unselect-text flex lg:h-5 lg:w-5 h-8 w-8 cursor-pointer items-center justify-center rounded-full border-[0.5px] !border-primary-light-gray-2 text-base text-[#2D2D2D] hover:bg-slate-600 hover:text-white active:bg-slate-300"
                    >
                      +
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </PopupWrapper>
  )
}

export const SortDropdown = props => {
  const { onChoose } = props
  const [active, setActive] = useState({ name: props.name, status: false })
  const handleChecked = () => {
    if (active.name === props.name && active.status === false) {
      setActive({ ...active, status: true })
    } else {
      setActive({ ...active, status: false })
    }
  }

  useEffect(() => {
    if (props.name) {
      setActive({ ...active, name: props.name })
    }
  }, [props.name])

  useEffect(() => {
    document.addEventListener('click', handleClickOutside)

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  })

  const handleClickOutside = e => {
    if (e.target.closest('.modal-' + props.name.toLowerCase().replace(/ /g, '-')) === null) {
      setActive({ ...active, status: false })
    }
  }

  return (
    <>
      <div
        className={`${
          props.className ??
          'relative flex h-max w-full flex-col border border-gray-400 outline-none'
        } modal-${props.name.toLowerCase().replace(/ /g, '-')}`}
      >
        <p className="absolute -top-2 left-1 bg-white px-1 text-xs text-primary-light-gray">
          {props.name}
        </p>
        <div className="relative">
          <input
            type="checkbox"
            className="peer absolute inset-x-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
            checked={active.status === true}
            onChange={() => handleChecked()}
          />
          <div className="flex h-max w-full items-center p-2">
            <p className="whitespace-nowrap font-poppins text-sm">
              {props.value ? (props.value === 'desc' ? 'High to low' : 'Low to high') : props.name}
            </p>
          </div>
          <div
            className={`absolute right-1 top-1/2 -translate-y-1/2 transition-transform duration-100 ${
              active.status === active ? 'rotate-180' : 'rotate-0'
            }`}
          >
            <BiChevronDown size={'20px'} className="text-gray-400" />
          </div>
        </div>

        <div
          className={`overflow-hidden bg-white transition-all duration-300 ${
            active.status ? 'max-h-96' : 'max-h-0'
          } `}
        >
          {props.value && (
            <div className="flex h-9 w-full items-center border-t border-primary-light-gray bg-white px-3 text-sm opacity-50">
              {props.name}
            </div>
          )}
          <div
            onClick={() => {
              onChoose('desc')
              handleChecked()
            }}
            className="flex h-9 w-full cursor-pointer items-center bg-white px-3 text-sm hover:brightness-95"
          >
            High to low
          </div>
          <div
            onClick={() => {
              onChoose('asc')
              handleChecked()
            }}
            className="flex h-9 w-full cursor-pointer items-center bg-white px-3 text-sm hover:brightness-95"
          >
            Low to high
          </div>
        </div>
      </div>
    </>
  )
}
