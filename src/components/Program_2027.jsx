import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { PlusCircleIcon } from '@heroicons/react/24/outline'

function TicketIcon(props) {
  return (
    <svg {...props} viewBox="0 0 576 512">
      <path d="M64 64C28.7 64 0 92.7 0 128v64c0 8.8 7.4 15.7 15.7 18.6C34.5 217.1 48 235 48 256s-13.5 38.9-32.3 45.4C7.4 304.3 0 311.2 0 320v64c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V320c0-8.8-7.4-15.7-15.7-18.6C541.5 294.9 528 277 528 256s13.5-38.9 32.3-45.4c8.3-2.9 15.7-9.8 15.7-18.6V128c0-35.3-28.7-64-64-64H64zm64 112l0 160c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16V176c0-8.8-7.2-16-16-16H144c-8.8 0-16 7.2-16 16zM96 160c0-17.7 14.3-32 32-32H448c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V160z" />
    </svg>
  )
}

// 2027 programme on the homepage. Entries without a ticketLink show "Billetter kommer snart".
// A list disappears by itself once every isoDate in it has passed (see Upcoming.jsx).
// Entries with a town are also listed in the sidebar (see Layout.jsx).

export const christmasNovember2027 = [
  {
    id: 202711201900,
    name: 'Bakkenteigen Kulturhus, Horten',
    town: 'Horten',
    imageUrl: '/thumbnails/Bakkenteigen_Kulturhus_Horten.webp',
    date: '20. november',
    time: '19:00',
    isoDate: '2027-11-20T18:00:00.000Z',
    ticketLink: 'https://bakkenteigen.ticketco.events/no/nb/e/christmas_with_nordic_tenors_2027/7DEMqo4fMw',
    pageUrl: '/konserter/horten-julekonsert-2027',
  },
  {
    id: 202711211800,
    name: 'Alles Kulturhus, Hønefoss',
    town: 'Hønefoss',
    imageUrl: '/thumbnails/Alles-Kulturhus.webp',
    date: '21. november',
    time: '18:00',
    isoDate: '2027-11-21T17:00:00.000Z',
    ticketLink: 'https://alleskulturhus.no/arrangement/christmas-with-nordic-tenors-2',
    pageUrl: '/konserter/honefoss-julekonsert-2027',
  },
  {
    id: 202711221900,
    name: 'Oslo Konserthus',
    town: 'Oslo',
    imageUrl: '/thumbnails/Oslo_Konserthus_thumb.webp',
    date: '22. november',
    time: '19:00',
    isoDate: '2027-11-22T18:00:00.000Z',
    ticketLink: 'https://oslokonserthus.no/program/christmas-with-nordic-tenors-2027',
    pageUrl: '/konserter/oslo-julekonsert-2027',
  },
  {
    id: 202711231800,
    name: 'Bølgen Kulturhus, Larvik',
    town: 'Larvik',
    imageUrl: '/thumbnails/Bølgen_kulturhus_thumb.webp',
    date: '23. november',
    time: '18:00',
    isoDate: '2027-11-23T17:00:00.000Z',
    ticketLink: 'https://www.bolgenkulturhus.no/program/christmas-with-nordic-tenors-2027/',
    pageUrl: '/konserter/larvik-julekonsert-2027',
  },
  {
    id: 202711241900,
    name: 'Hjertnes Kulturhus, Sandefjord',
    town: 'Sandefjord',
    imageUrl: '/thumbnails/Hjertnes_kulturhus_thumb.webp',
    date: '24. november',
    time: '19:00',
    isoDate: '2027-11-24T18:00:00.000Z',
    ticketLink: 'https://hjertnes.no/program/9513-christmas-with-nordic-tenors/',
    pageUrl: '/konserter/sandefjord-julekonsert-2027',
  },
  {
    id: 202711251800,
    name: 'Kolben Kulturhus, Kolbotn',
    town: 'Kolbotn',
    imageUrl: '/thumbnails/Kolben_Kulturhus.webp',
    date: '25. november',
    time: '18:00',
    isoDate: '2027-11-25T17:00:00.000Z',
    ticketLink: 'https://www.nordrefolloscener.no/program/8924-christmas-with-nordic-tenors/',
    pageUrl: '/konserter/kolbotn-julekonsert-2027',
  },
  {
    id: 202711261800,
    name: 'Blå Grotte, Fredrikstad',
    town: 'Fredrikstad',
    imageUrl: '/thumbnails/Blå_Grotte_thumb.webp',
    date: '26. november',
    time: '18:00',
    isoDate: '2027-11-26T17:00:00.000Z',
    ticketLink: 'https://blaagrotte.no/christmas-with-nordic-tenors-dm6x1by',
    pageUrl: '/konserter/fredrikstad-julekonsert-2027',
  },
  {
    id: 202711271900,
    name: 'Ullensaker Kulturhus',
    town: 'Ullensaker',
    imageUrl: '/thumbnails/Ullensaker_Kulturhus.webp',
    date: '27. november',
    time: '19:00',
    isoDate: '2027-11-27T18:00:00.000Z',
    ticketLink: 'https://www.ullensakerkulturhus.no/program/nordic-tenors/',
    pageUrl: '/konserter/ullensaker-julekonsert-2027',
  },
  {
    id: 202711281800,
    name: 'Kristiansand Domkirke',
    town: 'Kristiansand',
    imageUrl: '/thumbnails/Kristiansand_domkirke_thumb.webp',
    date: '28. november',
    time: '18:00',
    isoDate: '2027-11-28T17:00:00.000Z',
    ticketLink: 'https://nordic-moments-as.hoopla.no/event/kristiansandomkirke28.11.2027',
    pageUrl: '/konserter/kristiansand-julekonsert-2027',
  },
  {
    id: 202711291900,
    name: 'Arendal Kulturhus',
    town: 'Arendal',
    imageUrl: '/thumbnails/Arendal_kulturhus_thumb.webp',
    date: '29. november',
    time: '19:00',
    isoDate: '2027-11-29T18:00:00.000Z',
    ticketLink: 'https://www.arendalkulturhus.no/program/christmas-with-nordic-tenors-2027/',
    pageUrl: '/konserter/arendal-julekonsert-2027',
  },
  {
    id: 202711301900,
    name: 'Nøtterøy Kulturhus',
    town: 'Nøtterøy',
    imageUrl: '/thumbnails/Nøtterøy_kulturhus_thumb.webp',
    date: '30. november',
    time: '19:00',
    isoDate: '2027-11-30T18:00:00.000Z',
    ticketLink: 'https://notteroykulturhus.no/program/christmas-with-nordic-tenors/',
    pageUrl: '/konserter/notteroy-julekonsert-2027',
  },
]

export const christmasDecember2027 = [
  {
    id: 202712021800,
    name: 'Lillestrøm Kulturhus',
    town: 'Lillestrøm',
    imageUrl: '/thumbnails/Lillestrøm_Kultursenter.webp',
    date: '2. desember',
    time: '18:00',
    isoDate: '2027-12-02T17:00:00.000Z',
    ticketLink: 'https://checkout.ebillett.no/120/events/127793/purchase',
    pageUrl: '/konserter/lillestrom-julekonsert-2027',
  },
  {
    id: 202712041800,
    name: 'Askim Kulturhus',
    town: 'Askim',
    imageUrl: '/thumbnails/Askim_Kulturhus.webp',
    date: '4. desember',
    time: '18:00',
    isoDate: '2027-12-04T17:00:00.000Z',
    ticketLink: 'https://www.askimkulturhus.no/program/52131-christmas-with-nordic-tenors/',
    pageUrl: '/konserter/askim-julekonsert-2027',
  },
  {
    id: 202712061800,
    name: 'Maihaugsalen, Lillehammer',
    town: 'Lillehammer',
    imageUrl: '/thumbnails/Maihaugsalen_thumb.webp',
    date: '6. desember',
    time: '18:00',
    isoDate: '2027-12-06T17:00:00.000Z',
    ticketLink: 'https://maihaugsalen.no/program/christmas-with-nordic-tenors-2027',
    pageUrl: '/konserter/lillehammer-julekonsert-2027',
  },
  {
    id: 202712091800,
    name: 'Stormen, Bodø',
    town: 'Bodø',
    imageUrl: '/thumbnails/Stormen_thumb.webp',
    date: '9. desember',
    time: '18:00',
    isoDate: '2027-12-09T17:00:00.000Z',
    ticketLink: 'https://konserthus.stormen.no/program/nordic-tenors-09-12-2027',
    pageUrl: '/konserter/bodo-julekonsert-2027',
  },
  {
    id: 202712101800,
    name: 'Kulturbadet Sandnessjøen',
    town: 'Sandnessjøen',
    imageUrl: '/thumbnails/Kulturbadet_Sandnessjøen.webp',
    date: '10. desember',
    time: '18:00',
    isoDate: '2027-12-10T17:00:00.000Z',
    ticketLink: 'https://www.kulturbadet.no/nordic-tenors-jul-m4r8kra',
    pageUrl: '/konserter/sandnessjoen-julekonsert-2027',
  },
  {
    id: 202712111900,
    name: 'Moss Kulturhus - Parkteatret',
    town: 'Moss',
    imageUrl: '/thumbnails/Moss_Kulturhus_thumbnail.webp',
    date: '11. desember',
    time: '19:00',
    isoDate: '2027-12-11T18:00:00.000Z',
    ticketLink: 'https://www.mosskulturhus.no/event/christmas-with-nordic-tenors-2027/',
    pageUrl: '/konserter/moss-julekonsert-2027',
  },
  {
    id: 202712121800,
    name: 'Asker kulturhus',
    town: 'Asker',
    imageUrl: '/thumbnails/Asker_kulturhus_thumb.webp',
    date: '12. desember',
    time: '18:00',
    isoDate: '2027-12-12T17:00:00.000Z',
    ticketLink: 'https://www.askerkulturhus.no/program/christmas-with-nordic-tenors/',
    pageUrl: '/konserter/asker-julekonsert-2027',
  },
  {
    id: 202712131800,
    name: 'Parken Kulturhus, Ålesund',
    town: 'Ålesund',
    imageUrl: '/thumbnails/Parken_kulturhus.webp',
    date: '13. desember',
    time: '18:00',
    isoDate: '2027-12-13T17:00:00.000Z',
    ticketLink: 'https://www.parkenkulturhus.no/program/52169-christmas-with-nordic-tenors/',
    pageUrl: '/konserter/alesund-julekonsert-2027',
  },
  {
    id: 202712141900,
    name: 'Sandnes Kulturhus',
    town: 'Sandnes',
    imageUrl: '/thumbnails/Sandnes_kulturhus_thumb.webp',
    date: '14. desember',
    time: '19:00',
    isoDate: '2027-12-14T18:00:00.000Z',
    ticketLink: 'https://www.sandnes-kulturhus.no/program/52584-christmas-with-nordic-tenors/',
    pageUrl: '/konserter/sandnes-julekonsert-2027',
  },
  {
    id: 202712151800,
    name: 'Stavanger Konserthus',
    town: 'Stavanger',
    imageUrl: '/thumbnails/Stavanger_konserthus_thumb.webp',
    date: '15. desember',
    time: '18:00',
    isoDate: '2027-12-15T17:00:00.000Z',
    ticketLink: 'https://www.stavanger-konserthus.no/event/christmas-with-nordic-tenors-2027/',
    pageUrl: '/konserter/stavanger-julekonsert-2027',
  },
  {
    id: 202712161900,
    name: 'Kulturhuset Tromsø',
    town: 'Tromsø',
    imageUrl: '/thumbnails/Kulturhuset_tromsø_thumb.webp',
    date: '16. desember',
    time: '19:00',
    isoDate: '2027-12-16T18:00:00.000Z',
    ticketLink: 'https://kulturhuset.tr.no/arrangement/nordic-tenors-2027/',
    pageUrl: '/konserter/tromso-julekonsert-2027',
  },
  {
    id: 202712171830,
    name: 'Grieghallen, Bergen',
    town: 'Bergen',
    imageUrl: '/thumbnails/Grieghallen_Bergen_thumb.webp',
    date: '17. desember',
    time: '18:30',
    isoDate: '2027-12-17T17:30:00.000Z',
    ticketLink: 'https://www.ticketmaster.no/event/christmas-with-nordic-tenors-2027-billetter/1502862595',
    pageUrl: '/konserter/bergen-julekonsert-2027',
  },
  {
    id: 202712181800,
    name: 'Festiviteten, Haugesund',
    town: 'Haugesund',
    imageUrl: '/thumbnails/Festiviteten_Haugesund_thumb.webp',
    date: '18. desember',
    time: '18:00',
    isoDate: '2027-12-18T17:00:00.000Z',
    ticketLink: 'https://www.festiviteten.no/program/52110-christmas-with-nordic-tenors-2027/',
    pageUrl: '/konserter/haugesund-julekonsert-2027',
  },
  {
    id: 202712191800,
    name: 'Voss Kulturhus',
    town: 'Voss',
    imageUrl: '/thumbnails/Voss_Kulturhus.webp',
    date: '19. desember',
    time: '18:00',
    isoDate: '2027-12-19T17:00:00.000Z',
    ticketLink: 'https://vosskulturhus.no/mulig-konsert-med-nordic-tenors-t6jcc4y',
    pageUrl: '/konserter/voss-julekonsert-2027',
  },
  {
    id: 202712201800,
    name: 'Olavshallen, Trondheim',
    town: 'Trondheim',
    imageUrl: '/thumbnails/Olavshallen_thumb.webp',
    date: '20. desember',
    time: '18:00',
    isoDate: '2027-12-20T17:00:00.000Z',
    ticketLink: 'https://www.olavshallen.no/forestillinger/2026-12-21-christmas-with-nordic-tenors',
    pageUrl: '/konserter/trondheim-julekonsert-2027',
  },
  {
    id: 202712211800,
    name: 'Bærum Kulturhus, Sandvika',
    town: 'Sandvika',
    imageUrl: '/thumbnails/Bærum_kulturhus_thumb.webp',
    date: '21. desember',
    time: '18:00',
    isoDate: '2027-12-21T17:00:00.000Z',
    ticketLink: 'https://www.baerumkulturhus.no/arrangement/nordic-tenors-2027/',
    pageUrl: '/konserter/sandvika-julekonsert-2027',
  },
  {
    id: 202712221800,
    name: 'Drammens Teater',
    town: 'Drammen',
    imageUrl: '/thumbnails/Drammens_Teater_thumb.webp',
    date: '22. desember',
    time: '18:00 og 20:00',
    isoDate: '2027-12-22T17:00:00.000Z',
    ticketLink: 'https://www.drammensteater.no/program/52972-christmas-with-nordic-tenors/',
    pageUrl: '/konserter/drammen-julekonsert-2027',
  },
]

export const springTour2027 = [
  {
    id: 202704071900,
    name: 'Husebylåven, Skedsmokorset',
    town: 'Skedsmokorset',
    imageUrl: '/thumbnails/Varturne_2027_thumb.webp',
    date: '7. april',
    time: '19:00',
    isoDate: '2027-04-07T17:00:00.000Z',
    ticketLink: 'https://nordic-moments-as.hoopla.no/event/nordictenorshusebylaaven2027',
    pageUrl: '/konserter/skedsmokorset-an-evening-2027',
  },
  {
    id: 202704091900,
    name: 'Kolben Kulturhus, Kolbotn',
    town: 'Kolbotn',
    imageUrl: '/thumbnails/Kolben_Kulturhus.webp',
    date: '9. april',
    time: '19:00',
    isoDate: '2027-04-09T17:00:00.000Z',
    ticketLink: 'https://www.nordrefolloscener.no/program/9210-nordic-tenors-varkonsert/',
    pageUrl: '/konserter/kolbotn-an-evening-2027',
  },
  {
    id: 202704101800,
    name: 'Drammens Teater',
    town: 'Drammen',
    imageUrl: '/thumbnails/Drammens_Teater_thumb.webp',
    date: '10. april',
    time: '18:00',
    isoDate: '2027-04-10T16:00:00.000Z',
    ticketLink: 'https://www.drammensteater.no/program/52976-an-evening-with-nordic-tenors/',
    pageUrl: '/konserter/drammen-an-evening-2027',
  },
  {
    id: 202704131800,
    name: 'Kulturbadet Sandnessjøen',
    town: 'Sandnessjøen',
    imageUrl: '/thumbnails/Kulturbadet_Sandnessjøen.webp',
    date: '13. april',
    time: '18:00',
    isoDate: '2027-04-13T16:00:00.000Z',
    ticketLink: 'https://www.kulturbadet.no/nordic-tenors-tg5y7f',
    pageUrl: '/konserter/sandnessjoen-an-evening-2027',
  },
  {
    id: 202704191900,
    name: 'Østerås kirke',
    town: 'Østerås',
    imageUrl: '/thumbnails/Osteras_kirke_thumb.webp',
    date: '19. april',
    time: '19:00',
    isoDate: '2027-04-19T17:00:00.000Z',
    ticketLink: 'https://nordic-moments-as.hoopla.no/event/osteraas.kirke.19.04.2027.nordic.tenors',
    pageUrl: '/konserter/osteras-an-evening-2027',
  },
  {
    id: 202704070000,
    name: 'An evening with Nordic Tenors',
    imageUrl: '/thumbnails/Varturne_2027_thumb.webp',
    date: 'April 2027',
    dateEn: 'April 2027',
    isoDate: '2027-04-18T22:00:00.000Z',
  },
]

export const summerShow2027 = [
  {
    id: 202707080000,
    name: 'Teigen scene, Tønsberg',
    town: 'Tønsberg',
    shortDate: '8.–10. juli',
    shortDateEn: '8–10 Jul',
    imageUrl: '/thumbnails/Sommershow_Tonsberg_2027_thumb.webp',
    date: '8., 9. og 10. juli',
    dateEn: '8, 9 and 10 July',
    isoDate: '2027-07-10T20:00:00.000Z',
  },
  {
    id: 202707150000,
    name: 'Brygga Kulturhus, Halden',
    town: 'Halden',
    shortDate: '15.–17. juli',
    shortDateEn: '15–17 Jul',
    imageUrl: '/thumbnails/Sommershow_Halden_2027_thumb.webp',
    date: '15., 16. og 17. juli',
    dateEn: '15, 16 and 17 July',
    isoDate: '2027-07-17T20:00:00.000Z',
  },
]

function ConcertList({ id, concerts }) {
  const isEnglish = useRouter().pathname.startsWith('/en')
  const buyLabel = isEnglish ? 'Buy' : 'Kjøp'
  const ticketsComingLabel = isEnglish ? 'Tickets coming soon' : 'Billetter kommer snart'
  const ticketsLabel = isEnglish ? 'Tickets' : 'Billetter'
  const showMoreLabel = isEnglish ? 'Show more' : 'Vis mer'
  const displayDate = (concert) =>
    isEnglish
      ? concert.dateEn ??
        new Date(concert.isoDate).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          timeZone: 'Europe/Oslo',
        })
      : concert.date
  const displayTime = (concert) =>
    isEnglish ? concert.time.replace(' og ', ' and ') : `kl. ${concert.time}`
  const displayName = (concert) => (isEnglish && concert.nameEn) || concert.name
  const handleTicketClick = (event) => {
    event.stopPropagation()
  }

  const today = new Date()
  const upcomingConcerts = concerts.filter(
    (concert) => new Date(concert.isoDate) > today
  )

  return (
    <div
      id={id}
      className="w-full scroll-mt-32 overflow-x-hidden rounded-xl"
    >
      <section className="-mt-3 sm:mt-6">
        <ol className="mt-4 space-y-1 text-sm leading-6 text-gray-500">
          {upcomingConcerts.map((concert) => (
            <li
              key={concert.id}
              className="relative z-0 -ml-6 flex items-center space-x-2 rounded-xl border border-transparent bg-amber-50 px-4 py-0 transition duration-300 ease-in-out focus-within:bg-gray-50 hover:border hover:border-amber-400/5 hover:bg-amber-50/50 dark:bg-red-900/20 dark:focus-within:bg-gray-800/60 dark:hover:bg-red-950/40 sm:pl-7"
            >
              <Image
                src={concert.imageUrl}
                alt={displayName(concert)}
                width={50}
                height={50}
                className="-ml-0 mr-1.5 hidden h-14 w-14 flex-none rounded-full border border-red-600/60 dark:border-amber-400/50 sm:-ml-0 sm:mr-3 sm:flex"
              />

              <div className="flex-auto font-normal">
                {concert.pageUrl ? (
                  <Link href={concert.pageUrl}>
                    <p className="text-sm font-medium text-gray-900 dark:text-white sm:text-base">
                      {displayName(concert)}
                    </p>
                    <p className="-mt-5 flex flex-wrap gap-x-3 text-sm">
                      <span className="whitespace-nowrap font-bold text-gray-900 dark:text-white">
                        {displayDate(concert)}
                      </span>
                      {concert.time && <span className="whitespace-nowrap">{displayTime(concert)}</span>}
                    </p>
                  </Link>
                ) : (
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white sm:text-base">
                      {displayName(concert)}
                    </p>
                    <p className="-mt-5 flex flex-wrap gap-x-3 text-sm">
                      <span className="whitespace-nowrap font-bold text-gray-900 dark:text-white">
                        {displayDate(concert)}
                      </span>
                      {concert.time && <span className="whitespace-nowrap">{displayTime(concert)}</span>}
                    </p>
                  </div>
                )}
              </div>

              <div className="z-10 hidden sm:block">
                {concert.ticketLink ? (
                  <Link
                    href={concert.ticketLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleTicketClick}
                  >
                    <button className="dark:bg-t flex items-center justify-center px-0 py-0 text-sm text-gray-500 shadow-black/5 ring-black/5 transition duration-150 ease-in-out hover:bg-white focus:bg-transparent dark:text-gray-300 dark:ring-inset sm:rounded-lg sm:bg-white/80 sm:px-5 sm:py-2.5 sm:shadow-md sm:ring-1 sm:dark:bg-red-700/20 sm:dark:ring-white/5 sm:dark:hover:bg-white/5">
                      <span className="flex items-center gap-3 text-sm text-red-800 dark:text-white">
                        <TicketIcon className="mr-2 h-10 w-10 fill-red-700 focus:bg-transparent dark:fill-red-500 sm:mr-0 sm:h-6 sm:w-6" />
                        <span>{ticketsLabel}</span>
                      </span>
                    </button>
                  </Link>
                ) : (
                  <span className="text-sm text-gray-500 dark:text-gray-300">
                    {ticketsComingLabel}
                  </span>
                )}
              </div>

              <div className="z-10 sm:hidden">
                {concert.ticketLink ? (
                  <Link
                    href={concert.ticketLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleTicketClick}
                  >
                    <button className="dark:bg-t flex items-center justify-center rounded-lg bg-white/80 px-2.5 py-1.5 text-2xl text-gray-500 shadow-md shadow-black/5 ring-1 ring-black/5 transition duration-150 ease-in-out hover:bg-white focus:bg-transparent dark:bg-red-700/20 dark:text-gray-300 dark:ring-inset dark:ring-white/5 dark:hover:bg-white/10">
                      <span className="flex items-center gap-3 text-sm text-red-800 dark:text-white">
                        <TicketIcon className="mr-0 h-6 w-6 fill-red-700 focus:bg-transparent dark:fill-red-500 sm:mr-0 sm:h-6 sm:w-6" />
                        <span className="text-left text-sm">{buyLabel}</span>
                      </span>
                    </button>
                  </Link>
                ) : (
                  <span className="text-sm text-gray-500 dark:text-gray-300">
                    {ticketsComingLabel}
                  </span>
                )}
              </div>

              <div>
                {concert.pageUrl ? (
                  <Link href={concert.pageUrl}>
                    <div className="-m-2 flex items-center rounded-full p-1.5 text-sm text-gray-500 hover:text-gray-600 dark:text-amber-400">
                      <p className="hidden px-3 sm:block">{showMoreLabel}</p>
                      <PlusCircleIcon
                        className="ml-3 h-7 w-7 sm:hidden"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <div className="h-10 w-full border-none border-gray-300/30 dark:border-gray-300/10" />
    </div>
  )
}

export function Jul_November_2027() {
  return <ConcertList id="jul-november-2027" concerts={christmasNovember2027} />
}

export function Jul_Desember_2027() {
  return <ConcertList id="jul-desember-2027" concerts={christmasDecember2027} />
}

export function Varturne_2027() {
  return <ConcertList id="liste-varturne-2027" concerts={springTour2027} />
}

export function Sommershow_2027() {
  return <ConcertList id="liste-sommershow-2027" concerts={summerShow2027} />
}
