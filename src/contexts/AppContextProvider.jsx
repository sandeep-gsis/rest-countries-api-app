import { useState, createContext, useMemo, useEffect } from 'react'
// import useFetchData from './../hooks/useFetchData'
// import useFindRegions from '../hooks/useFindRegions'

const AppContext = createContext()

const AppContextProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(true)

    const [selectedRegion, setSelectedRegion] = useState('')

    const [inputValue, setInputValue] = useState('')

    let baseUrl = 'https://restcountries.com/v3.1'
    let requiredFields =
        'name,capital,population,region,flags,cca3,tld,currencies,languages,subregion,borders'

    let defaultUrl = `${baseUrl}/all?${requiredFields}`

    // useEffect(() => {
    //     setUrl(`${baseUrl}/alpha/${countryCode}`)
    //     const { data, isPending, error: fetchError } = useFetchData(url)
    //     setCountryDetails(data)
    // }, [countryCode])
    // console.log(countryDetails)

    // useEffect(() => {
    //     if (inputValue) {
    //         setSelectedRegion('')
    //         setUrl(`${baseUrl}/name/${inputValue}?fields=${requiredFields}`)
    //     } else if (selectedRegion) {
    //         setUrl(
    //             `${baseUrl}/region/${selectedRegion}?fields=${requiredFields}`
    //         )
    //     } else {
    //         setUrl(`${baseUrl}/all?fields=${requiredFields}`)
    //     }
    //     // setCountriesList(data)
    //     const {
    //         data: countriesList,
    //         isPending,
    //         error: fetchError,
    //     } = useFetchData(url)
    //     setCountries(countriesList)
    // }, [selectedRegion, inputValue])

    const changeTheme = () => {
        setIsDarkMode((prevMode) => !prevMode)
    }

    // let allRegions = useMemo(() => findRegions(countriesInfo), [countriesInfo])
    // console.log('From context: ', countryCode)
    // console.log('From context: ', countryDetails)
    return (
        <AppContext.Provider
            value={{
                isDarkMode,
                changeTheme,

                selectedRegion,
                setSelectedRegion,

                inputValue,
                setInputValue,

                baseUrl,
                requiredFields,
                defaultUrl,
            }}
        >
            {children}
        </AppContext.Provider>
    )
}

export { AppContext, AppContextProvider }
