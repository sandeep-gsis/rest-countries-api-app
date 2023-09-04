import { FaMoon } from 'react-icons/fa'
import { useContext } from 'react'
import { AppContext } from '../contexts/AppContextProvider'

const Header = () => {
    const { changeTheme } = useContext(AppContext)
    return (
        <div className='bg-white shadow-md dark:bg-blue-6'>
            <div className=' flex items-center p-9 md:p-6'>
                <h1 className='font-bold text-xl md:text-2xl'>
                    Where in the world?
                </h1>
                <FaMoon className='ml-auto' onClick={changeTheme} />
            </div>
        </div>
    )
}
export default Header
