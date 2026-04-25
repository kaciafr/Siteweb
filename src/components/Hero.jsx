import React from 'react'

const Hero = () => {
  return (
    <div className='min-h-screen flex flex-row justify-around items-center px-20'>
      
      <div className='flex flex-col gap-5'>
        <p className='text-blue-400 text-lg font-medium tracking-widest uppercase'>
          Bienvenue sur mon portfolio
        </p>
        <h1 className='text-6xl font-bold text-white leading-tight'>
          Bonjour, <br/> Je suis <span className='text-blue-400'>Kaci</span>
        </h1>
        <p className='text-slate-400 text-xl max-w-md'>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Est, obcaecati necessitatibus sint soluta distinctio nostrum molestias praesentium rem nihil. Eum asperiores laboriosam provident ut? Rem necessitatibus amet voluptates eos odio? <br />
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Explicabo molestias, reiciendis dolorum doloribus doloremque, quisquam nihil quae alias dolores autem voluptates perferendis assumenda dolorem, voluptate sunt voluptatem? Accusantium, autem laboriosam!
        </p>
        
      </div>

      <div className='relative'>
        <div className='absolute -inset-2 bg-blue-500 rounded-full blur-2xl opacity-30'></div>
        <img 
          src="https://picsum.photos/400/400" 
          alt="Kaci" 
          className='relative rounded-full w-80 h-80 object-cover border-4 border-blue-400'
        />
      </div>

    </div>
  )
}

export default Hero
