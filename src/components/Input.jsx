import { FaSearch } from 'react-icons/fa'
import Panel from './Panel'

const Input = ({ value, onChange }) => {
    return (
        <Panel className='flex gap-4 items-center'>
            <FaSearch className='' />
            <input
                type='text'
                className='bg-inherit px-4 dark:focus:outline-none dark:focus:outline-blue-200/50'
                placeholder='Search for a country'
                onChange={onChange}
                value={value}
                name='search_country'
            />
        </Panel>
    )
}
export default Input
