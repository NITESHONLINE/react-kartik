import React from 'react'

const Header = () => {
  return (
    <div>
        <nav className='flex justify-center items-center bg-green-400 h-[70px] text-xl text'>
          <ul className='flex gap-4'>
            <li><a href="">Home</a></li>
            <li><a href="">About</a></li>
            <li><a href="">Blog</a></li>
            <li><a href="">Contact</a></li>
          </ul>
        </nav>

    </div>
  )
}

export default Header
