import React from 'react'

const Pay = () => {
  return (
    <div className='border-t-gray border-t-[2px] flex flex-col gap-4 pt-4 p-2'>
        <div className='flex items-center justify-between text-[15px] font-bold text-gray-500'>
            <p>Payment Method</p>
            <p className='flex items-center gap-2'>
                <span>Visa Ending 2986</span>
                <div className='w-8 h-6 bg-blue-800 rounded-md'></div>
            </p>
        </div>
        <button className='printer bg-gray-900 p-4 rounded-[16px] text-white'>
            Pay Now
        </button>


    </div>
  )
}

export default Pay