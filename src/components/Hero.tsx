import 'boxicons/css/boxicons.min.css';

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h[calc(90vh-6rem)]">
      <div className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-[0]">
        <div className='relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from[#656565] to [e99b]'> 
            <div className="bg-[#fff] text-black  py-2 px-4 rounded-md border-none transition-all duration-500 hover:bg-white cursor-pointer">
                <i class='bx bx-gift'></i>  SEND A GIFT   
            </div>
            <div>
              <h2 className="text-3xl text-white bg-gradient-to-t">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
              </h2>
              <p className="flex flex-row justify-center items-center text-white">  
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatum fugit labore quasi. Eius nobis quo mollitia ad asperiores debitis ratione! Ex, quos nisi? Et ducimus numquam harum accusamus ullam perspiciatis?
              </p>
            </div>

        </div>
      </div>
    </main>
  )
}

export default Hero
