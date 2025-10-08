import { ConnectButton } from "@mysten/dapp-kit"
import { useNavigation } from "../providers/theme/navigation/NavigationContext"


const Navbar = () => {
    const {currentPage, navigate} = useNavigation()
  return (
    <nav className='bg-gray-200 dark:bg-gray-800 p-4 shadow-md'>
        <div className="flex justify-between items-center">
            <ol className="flex space-x-6">
            <li>
                <button 
                onClick={() => navigate("/")}
                className={`px-4 py-2 rounded ${currentPage === "/" ? "bg-blue-400 text-white underline" : ""}`}>Home</button>
            </li>
            <li>
                <button 
                onClick={() => navigate("/wallet")}
                className={`px-4 py-2 rounded ${currentPage === "/wallet" ? "bg-blue-400 text-white underline" : ""}`}>Wallet</button>
            </li>
        </ol>

        <ConnectButton />
        </div>
        
    </nav>
  )
}

export default Navbar