import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import RoughFilters from '../ui/RoughFilters.jsx'

export default function Layout() {
  return (
    // u-canvas/u-scope provide the design unit (--u) used by every u* utility.
    <div className="u-canvas min-h-dvh overflow-x-clip">
      <div className="u-scope flex min-h-dvh flex-col">
        <RoughFilters />
        <Navbar />
        <main className="relative flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
