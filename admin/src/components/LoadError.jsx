const LoadError = ({ what, message, retry }) => (
  <div className='panel px-6 py-14 text-center'>
    <p className='mb-5'>The {what} could not be loaded. {message}</p>
    <button type='button' className='btn btn-dark' onClick={retry}>Try again</button>
  </div>
)

export default LoadError
