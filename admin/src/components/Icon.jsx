const paths = {
  home: <path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4z" />,
  orders: <path d="M4 7.5 12 3.5l8 4v9l-8 4-8-4zm0 0 8 4 8-4M12 11.5v9M8 5.5l8 4" />,
  products: <path d="M9 4c.6 1.6 1.6 2.4 3 2.4S14.4 5.6 15 4l5.5 3-2 4.5-2.5-1V20H8v-9.5l-2.5 1-2-4.5z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  exit: <path d="M10 4H4.5v16H10M9.5 12H20m-4.5-4.5L20 12l-4.5 4.5" />,
  photo: <><path d="M4 5h16v14H4z" /><path d="m4 16 5-5 4.5 4.5L16 13l4 4" /><circle cx="15.5" cy="9" r="1.2" /></>,
  down: <path d="m6 9.5 6 6 6-6" />,
  trash: <path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13" />,
}

const Icon = ({ name, size = 22, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
    {paths[name]}
  </svg>
)

export default Icon
