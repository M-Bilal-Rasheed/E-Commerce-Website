const paths = {
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6" /></>,
  bag: <><path d="M5 8.5h14l1 12H4z" /><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4" /></>,
  menu: <path d="M3 8h18M3 16h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  back: <path d="M20 12H4m6-6-6 6 6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  exchange: <path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4 4-4-4 4-4" />,
  parcel: <path d="M4 7.5 12 3.5l8 4v9l-8 4-8-4zm0 0 8 4 8-4M12 11.5v9M8 5.5l8 4" />,
  chat: <path d="M4 5h16v11.5h-8.5L7 20.5v-4H4z" />,
}

const Icon = ({ name, size = 22, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
    {paths[name]}
  </svg>
)

export default Icon
