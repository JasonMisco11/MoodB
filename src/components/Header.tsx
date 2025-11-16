import 'boxicons/css/boxicons.min.css';

const Header = () => {
    // toggle mobile menu
    const toggleMobileMenu = () => {
        const mobileMenu = document.getElementById('mobileMenu')
        
        // condition to check hamburger menu
        if (mobileMenu?.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        } else {
            mobileMenu.classList.add('hidden');
                }
        }
    
  return (
    <header className= "flex justify-between items-center py-4 px-4 lg:px-20 " >
      
      <h1 className="text-3xl md:text-4xl lg:5xl font-light m-0 text-white">MoodBux</h1>

      <nav className="text-white hidden md:flex items-center gap-12">
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#">Home</a>
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#">Create Gift</a>
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#">Gallery</a>
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#">Pricing</a>
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#">Contact</a>
      </nav>

      <button className="hidden md:block bg-[#fff] text-black  py-2 px-4 rounded-md border-none transition-all duration-500 hover:shadow-[0_0_15px_rgba(255,255,255,1.5)] cursor-pointer z-50">Sign Up</button>
    
    {/* Responsive, with hamburger menu icon from boxicon*/}
    <button onClick={toggleMobileMenu} className="md:hidden text-3xl p-2 z-50 text-white">
        <i class='bx bx-menu'></i>
    </button>
    
    {/*Hmaburger menu customizatins  */}
    <div id='mobileMenu' className='hidden fixed top-16 bottom-0 left-0 right-0 p-5 md:hidden z-40 bg-black bg-opacity-70 backdrop-blur -md'>
        <nav className='flex flex-col gap-6 items-center text-white'>
            <a className="text-base tracking-wider transition-colors hover:text-gray-500 z-50" href="#">Home</a>
            <a className="text-base tracking-wider transition-colors hover:text-gray-500 z-50" href="#">Create Gift</a>
            <a className="text-base tracking-wider transition-colors hover:text-gray-500 z-50" href="#">Gallery</a>
            <a className="text-base tracking-wider transition-colors hover:text-gray-500 z-50" href="#">Pricing</a>
            <a className="text-base tracking-wider transition-colors hover:text-gray-500 z-50" href="#">Contact</a>
        </nav>
    </div>


    </header>
  )
}

export default Header
