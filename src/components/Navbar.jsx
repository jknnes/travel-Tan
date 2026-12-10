import { NavLink } from 'react-router-dom'

const photos = [
  {
    title: 'Team Meeting',
    image: '/images/logo.jpg',
  },
]

function Navbar() {
  const menus = [
    { name: 'Home', path: '/' },
    { name: 'Tours', path: '/tours' },
    { name: 'Tips', path: '/tips' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="bg-[#800020] text-white">
  <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <img src="images/logo.jpg" alt="" className=" w-full cover-object w-15 h-15 rounded-4xl"/>
      </div>
      <h1 className="text-xl font-bold ">Blue Horizon Travel</h1>
    </div>
    <ul className="flex flex-wrap items-center gap-2">
      {menus.map((menu) => (
        <li key={menu.path}>
          <NavLink to={menu.path}>
            <span
              className="block rounded-md px-4 py-2 transition-all duration-200
                         hover:text-yellow-500 hover:scale-105"
            >
              {menu.name}
            </span>
          </NavLink>
        </li>
      ))}
    </ul>
  </div>
</nav>
  )
}

export default Navbar