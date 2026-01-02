import React, { useEffect } from 'react'

const PopupWrapper = ({ setOpen, isSearch = false, handleCloseSearch, children, name }) => {
  useEffect(() => {
    document.addEventListener('click', handleClickOutside)

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  })

  const handleClickOutside = e => {
    if (e.target.closest(`.modal${name ? '-' + name : ''}`) === null) {
      if (isSearch === true) {
        handleCloseSearch()
      } else {
        setOpen(false)
      }
    }
  }

  return (
    <div className={`modal${name ? '-' + name : ''}`}>
      <div className="modal-content">{children}</div>
    </div>
  )
}

export default PopupWrapper
