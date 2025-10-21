import React from 'react'
import { Wifi,Signal, LucideBatteryFull } from "lucide-react";

const Header = () => {
  return (
    <header className='flex text-black items-center justify-between text-sm  pt-4'>
      <div>
        <p>9:41</p>
      </div>

      <div className='flex items-center gap-2'>
        <Wifi className='w-4 h-4' color='black' strokeWidth={3}/>
        <Signal className='w-4 h-4' color='black' strokeWidth={3}/>
        <LucideBatteryFull className='w-4 h-4' color='black' strokeWidth={3}/>
      </div>

    </header>
  )
}

export default Header