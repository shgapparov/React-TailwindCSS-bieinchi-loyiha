import React from 'react'

export default function Sherzod() {
  return (
    <div className=" h-screen items-center bg-gray-200 flex justify-center m-0 ">
      <div className='w-200 h-167 text-[#006668] bg-[#EBF9FF] flex justify-center items-center flex-col gap-46 relative'>
        {/* headeri */}
          <div className='w-full h-16 flex justify-between items-center px-13 py-7  shrink-0 m-0 absolute top-0 '  >
            <div className=' hidden text-2xl md:block '><h1>Lucid-Horizon</h1></div>
            <div className='flex justify-center items-center gap-7  '>
              <a href="#">Discover</a>
              <a href="#">Search</a>
              <a href="#">Activity</a>
              <a href="#">Profile</a>
              <img className=' hidden md:block' src="/button.svg" alt="rasm" />
              <img  src="/nastroyka.svg" alt="rasm" />
            
            </div>
          </div>
          {/* ortasi */}
          <div className=' flex justify-center items-center  absolute top-31 ' >
                <div className='w-80 h-104 bg-white rounded-3xl overflow-hidden relative'>
                  {/* kattarasm */}
                    <div><img  src="/cod.svg" alt="rasm" /></div>
                    {/* logo */}
                    <div>
                      <div className='w-20 h-20 absolute translate-x-30 bottom-61 rounded-[50%] overflow-hidden border-3 border-blue-500'><img src="/o'zim.jpg" alt="rasm" />
                       
                      </div>
                      <div className='absolute top-36 left-45 w-8 overflow-hidden'> <img src="/galichka.svg" alt="rasm" /></div>

                    </div>
                    {/* textlar */}
                    <div className='text-center mt-5 p-4'>
                      <h1 className='text-2xl'>Sherzod</h1>
                      <h2 className='text-xl'>React Developer</h2>
                      <h3 className='l'>Building fluid user experiences with React and Tailwind CSS width clean code and high-end digital aesthetics</h3>
                    </div>
                    {/* buttonlar */}
                    <div className='text-center flex justify-center gap-4'>
                      <h1 className='bg-blue-200 p-1 rounded-2xl w-17 items-center'>UI/UX</h1>
                      <h1 className='bg-blue-200 p-1 rounded-2xl w-28 items-center'>Architecture</h1>
                    </div>
                    {/* buttoncha */}
                    <div className='flex justify-center items-center mt-4'><button className='bg-[#52F2F5] w-39 h-9 items-center rounded-2xl'>Connect</button></div>

                </div>
          </div>


      </div>
    </div>
  )
}
