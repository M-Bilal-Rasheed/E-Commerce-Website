import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import { whenSignedOut } from './lib/api'

const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const { pathname } = useLocation()

  useEffect(() => { localStorage.setItem('token', token) }, [token])
  useEffect(() => whenSignedOut(() => setToken('')), [])

  return (
    <>
      <ToastContainer position='bottom-right' hideProgressBar autoClose={3000} />
      {!token ? <Login setToken={setToken} /> : (
        <div className='min-h-dvh lg:grid lg:grid-cols-[15.5rem_1fr]'>
          <Sidebar signOut={() => setToken('')} />
          <main key={pathname} className='page mx-auto w-full min-w-0 max-w-[82rem] px-4 pb-28 pt-7 sm:px-8 lg:px-10 lg:pb-14 lg:pt-10'>
            <Routes>
              <Route path='/' element={<Overview token={token} />} />
              <Route path='/add' element={<Add token={token} />} />
              <Route path='/list' element={<List token={token} />} />
              <Route path='/orders' element={<Orders token={token} />} />
              <Route path='*' element={<Navigate to='/' replace />} />
            </Routes>
          </main>
        </div>
      )}
    </>
  )
}

export default App
