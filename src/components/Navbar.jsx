import { Link } from "react-scroll"

function Navbar() {
  return (
    <div className="w-full h-14 fixed top-0 bg-gray-700 flex gap-14 justify-center text-white text-xl py-3">
        <Link to='blue' smooth={true} duration={300} className="cursor-pointer">Blue</Link>
        <Link to='green' smooth={true} duration={300} className="cursor-pointer">Green</Link>
        <Link to='red' smooth={true} duration={300} className="cursor-pointer">Red</Link>
        <Link to='yellow' smooth={true} duration={300} className="cursor-pointer">Yellow</Link>
    </div>
  )
}

export default Navbar