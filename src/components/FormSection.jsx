import Input from './Input'
import Dropdown from './Dropdown'
import { useState, useContext, useEffect } from 'react'
import { AppContext } from './../contexts/AppContextProvider'
import useFetchData from '../hooks/useFetchData'
import useFindRegions from '../hooks/useFindRegions'

const FormSection = () => {
    const [regions, setRegions] = useState([])
    const {
        //        regions,
        inputValue,
        setInputValue,
        selectedRegion,
        setSelectedRegion,
        defaultUrl,
    } = useContext(AppContext)

    console.log('Axios Call FormSection')
    const { data: countries, isPending, error } = useFetchData(defaultUrl)

    useEffect(() => {
        if (!error && !isPending && countries) {
            let foundRegions = countries && useFindRegions(countries)
            foundRegions.unshift('All')
            setRegions(foundRegions)
        }
    }, [isPending])

    const handleOptionClick = (selectedOption) => {
        if (selectedOption === 'All') {
            setSelectedRegion('')
        } else {
            setSelectedRegion(selectedOption)
        }
    }

    const handleInputChange = (e) => {
        setInputValue(e.target.value)
    }

    return (
        <form className='flex justify-between pt-5'>
            <Input value={inputValue} onChange={handleInputChange} />
            <Dropdown
                options={regions}
                onSelect={handleOptionClick}
                selectedOption={selectedRegion}
            />
        </form>
    )
}
export default FormSection
