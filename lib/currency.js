import accounting from 'accounting'

export const formatCurrency = (price, currency) => {
  const options = {
    symbol: '', // Simbol mata uang (kosong jika tidak ada)
    format: '%s%v', // Format penulisan harga
    precision: 2, // Jumlah digit desimal
    thousand: ',', // Separator ribuan
    decimal: '.', // Separator desimal
  }

  switch (currency) {
    case 'IDR':
      options.format = 'IDR #,###'
      options.symbol = 'IDR '
      options.precision = 0
      break
    // case 'USD':
    //   options.symbol = '$ '
    //   break
    // case 'EUR':
    //   options.symbol = '€ '
    //   break
    // case 'GPB':
    //   options.symbol = '£ '
    //   break
    // case 'AUD':
    //   options.symbol = 'A$ '
    //   break
    // Tambahkan mata uang lainnya sesuai kebutuhan
    default:
      break
  }

  return accounting.formatMoney(price, options)
}

export const formatPrice = (amount, currencyCode = 'IDR') => {
  return `${currencyCode} ${accounting.formatMoney(amount, '', '.', '.')}`;

}
// this code if using multi currencies
// export const formatPrice = (amount, currencyCode) => {
//   const options = {
//     style: 'currency',
//     currency: currencyCode,
//     maximumFractionDigits: currencyCode === 'IDR' ? 0 : 2,
//   }
//   let currencySymbol

//   // Setel simbol mata uang khusus untuk IDR
//   if (currencyCode === 'IDR') {
//     currencySymbol = 'IDR '
//   }

//   const formatter = new Intl.NumberFormat('id-ID', options)

//   // Gunakan simbol mata uang khusus jika ada
//   if (currencySymbol) {
//     return formatter
//       .formatToParts(amount)
//       .map(part => {
//         if (part.type === 'currency') {
//           return currencySymbol
//         } else {
//           return part.value
//         }
//       })
//       .join('')
//   }

//   return formatter.format(amount)
// }
