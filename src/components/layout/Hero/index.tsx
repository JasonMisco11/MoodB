import 'boxicons/css/boxicons.min.css';

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h[calc(90vh-6rem)]">
      <div className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-[0]">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider my-4 text-white">
                Turn Moments into<br /> <span className='bg-gradient-to-r from-pink-300 to-pink-400 bg-clip-text text-transparent'>Memories.</span> 
              </h2>
              <p className="text-base sm:text-lg text-gray-400 max-w-[25rem] lg:max-w-[30rem] my-8">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
              </p>
        <div className='relative w-[95%] sm:w-48 h-10'> 
          
            <button className="bg-[#fff] text-black text-xl py-2 px-4 rounded-md border-none transition-all duration-500 hover:shadow-[0_0_15px_rgba(255,255,255,1.5)] cursor-pointer">
                <i className='bx bx-gift'></i>  SEND A GIFT   
            </button>
                      
          
        </div>  
      </div>
      <div className="flex lg:mr-50">
        
      </div>
    </main>
  )
}

export default Hero
