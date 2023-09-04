import { useState, useEffect, useContext } from 'react'
import { AppContext } from '../contexts/AppContextProvider'

const useSetUrl = () => {
    const {
        inputValue,
        selectedRegion,
        baseUrl,
        requiredFields,
        setInputValue,
        setSelectedRegion,
    } = useContext(AppContext)

    const [url, setUrl] = useState('')

    useEffect(() => {
        if (inputValue) {
            setSelectedRegion('')
            setUrl(`${baseUrl}/name/${inputValue}?fields=${requiredFields}`)
        } else if (selectedRegion) {
            if (selectedRegion === 'All') {
                console.log('Inside All')
                setUrl(`${baseUrl}/all?fields=${requiredFields}`)
            } else {
                setUrl(
                    `${baseUrl}/region/${selectedRegion}?fields=${requiredFields}`
                )
            }
            setInputValue('')
        } else {
            setUrl(`${baseUrl}/all?fields=${requiredFields}`)
        }
        // console.log(url)
    }, [inputValue, selectedRegion])
    return { url }
}
export default useSetUrl
