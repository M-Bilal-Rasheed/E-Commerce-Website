import { Link } from 'react-router-dom'

const NotFound = ({ title = 'We can’t find that page', message = 'The link may be old, or the address may have a typo in it.' }) => (
  <div className='wrap flex min-h-[65svh] flex-col items-center justify-center py-24 text-center'>
    <h1 className='h-page'>{title}</h1>
    <p className='mb-8 mt-4 text-lg text-muted'>{message}</p>
    <Link to='/collection' className='btn btn-dark'>Shop the collection</Link>
  </div>
)

export default NotFound
