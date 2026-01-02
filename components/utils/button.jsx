import Link from 'next/link'

export const TagComponent = ({ url, borderColor, title, customStyle }) => {
  return (
    <Link href={url ?? ''}>
      <a
        className={`px-2 py-1 rounded-full cursor-pointer border ${
          borderColor + ' ' + customStyle
        }`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {title}
      </a>
    </Link>
  )
}
