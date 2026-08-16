'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import {motion} from 'motion/react'


export default function Header() {
    const pathname = usePathname()
  return (
    <header >
        <div className='main-container inner'> 

      <Link href='/'>
      <h1 className='text-3xl'>Crypto</h1>
      </Link>
      <nav className='gap-3'>
        <Link href={'/'} className={`hidden sm:block ${pathname === '/' ? 'text-gray-700 font-semibold' : ''}`}>
  Home
</Link>
<p>Search</p>
<Link href={'/coins'} className={pathname === '/coins' ? 'text-gray-700 font-semibold' : ''}>
  Coins
</Link>
      </nav>
        </div>
    </header>
  )
}
