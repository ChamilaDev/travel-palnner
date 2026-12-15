import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import Home from '@/pages/Home'
import Drafting from '@/pages/Drafting'
import Planner from '@/pages/Planner'
import Budget from '@/pages/Budget'
import Together from '@/pages/Together'
import Trips from '@/pages/Trips'
import Credits from '@/pages/Credits'
import Kit from '@/pages/Kit'
import NotFound from '@/pages/NotFound'
import Today from '@/pages/phone/Today'
import NextStop from '@/pages/phone/NextStop'
import Wallet from '@/pages/phone/Wallet'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/drafting', element: <Drafting /> },
      { path: '/trip/:id', element: <Planner /> },
      { path: '/trip/:id/budget', element: <Budget /> },
      { path: '/trip/:id/together', element: <Together /> },
      { path: '/trips', element: <Trips /> },
      { path: '/m/today', element: <Today /> },
      { path: '/m/stop', element: <NextStop /> },
      { path: '/m/tickets', element: <Wallet /> },
      { path: '/credits', element: <Credits /> },
      { path: '/kit', element: <Kit /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
