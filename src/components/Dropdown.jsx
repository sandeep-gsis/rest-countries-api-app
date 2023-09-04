import { FaChevronDown } from 'react-icons/fa'
import Panel from './Panel'
import { useState } from 'react'

const Dropdown = ({ options, onSelect, selectedOption }) => {
    const [isOpen, setIsOpen] = useState(false)
    const handleClick = () => {
        // Invert the isOpen value
        setIsOpen((prevState) => !prevState)
    }

    let renderedOptions = []
    if (options) {
        renderedOptions = options.map((option, index) => {
            return (
                <li
                    className='hover:bg-blue-9 cursor-pointer w-full px-8 py-2 hover:text-white'
                    key={index}
                    onClick={() => onSelect(option)}
                >
                    {option}
                </li>
            )
        })
    }

    return (
        <div onClick={handleClick}>
            <Panel className='relative cursor-pointer'>
                <div className='flex gap-3 items-center bg-inherit'>
                    <div className=''>
                        {selectedOption ? selectedOption : 'Filter by Region'}
                    </div>
                    <FaChevronDown className='ml-auto text-xs' />
                </div>
                {isOpen && (
                    <ul className='absolute z-10 bg-inherit  w-full -ml-8 mt-7 shadow-lg  rounded-md'>
                        {renderedOptions}
                    </ul>
                )}
            </Panel>
        </div>
    )
}
export default Dropdown
