import Link from 'next/link'
import { useRouter } from 'next/router'
import clsx from 'clsx'

const MONTHS = {
  no: 'jan. feb. mars april mai juni juli aug. sep. okt. nov. des.'.split(' '),
  en: 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),
}

// "20. nov." / "20 Nov". Links that span several days bring their own label.
function shortDate(link, isEnglish) {
  if (!link.isoDate) return null
  const label = isEnglish ? link.shortDateEn : link.shortDate
  if (label) return label
  const date = new Date(link.isoDate)
  const day = date.getUTCDate()
  const month = MONTHS[isEnglish ? 'en' : 'no'][date.getUTCMonth()]
  return isEnglish ? `${day} ${month}` : `${day}. ${month}`
}

export function Navigation({ navigation, className, isEnglish }) {
  let router = useRouter()

  return (
    <nav className={clsx('text-base lg:text-base', className)}>
      <ul role="list" className="space-y-9">
        {navigation.map((section, index) => (
          <li key={section.title}>
            <h2
              className={clsx(
                index === 0
                  ? 'font-logo lowercase'
                  : 'font-display font-semibold',
                'text-gray-900 dark:text-white sm:text-lg'
              )}
            >
              {(isEnglish && section.enTitle) || section.title}
            </h2>
            <ul
              role="list"
              className="mt-2 space-y-2 border-l-2 border-gray-100 dark:border-gray-800 lg:mt-4 lg:space-y-4 lg:border-gray-200"
            >
              {section.links.map((link) => {
                const href = (isEnglish && link.enHref) || link.href
                const title = (isEnglish && link.enTitle) || link.title
                const date = shortDate(link, isEnglish)
                return (
                  <li key={`${title}-${href}`} className="relative">
                    <Link
                      href={href}
                      className={clsx(
                        'flex w-full items-baseline justify-between gap-3 pl-3.5 text-sm before:pointer-events-none before:absolute before:-left-1 before:top-1/2 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full',
                        href === router.pathname
                          ? 'font-semibold text-sky-800 before:bg-sky-800 dark:text-gold-500 before:dark:bg-gold-500'
                          : 'text-sm text-gray-500 before:hidden before:bg-gray-300 hover:text-gray-600 hover:before:block dark:text-gray-400 dark:before:bg-gray-700 dark:hover:text-gray-300'
                      )}
                    >
                      <span>{title}</span>{' '}
                      {date && (
                        <span className="flex-none text-xs font-normal tabular-nums text-gray-500 dark:text-gray-400">
                          {date}
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}
