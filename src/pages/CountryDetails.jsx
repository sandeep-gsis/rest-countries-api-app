import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { useState, useContext, useEffect } from 'react'
import { AppContext } from '../contexts/AppContextProvider'
import Button from './../components/Button'
import useFetchData from '../hooks/useFetchData'
import { nanoid } from 'nanoid'

const CountryDetails = () => {
    const { baseUrl, requiredFields, defaultUrl } = useContext(AppContext)

    const location = useLocation()

    const [country, setCountry] = useState([])

    let nativeName = ''
    let currency = ''
    let languageArray = []
    let renderedBorderCountries = []
    let countryId = useParams().countryId

    const [currentPath, setCurrentPath] = useState(`/countries/${countryId}`)

    const [url, setUrl] = useState('')

    useEffect(() => {
        setUrl(`${baseUrl}/alpha/${countryId}?${requiredFields}`)
    }, [countryId])

    const { data: countryDetails } = useFetchData(url)
    const { data: countries } = useFetchData(defaultUrl)

    const navigate = useNavigate()

    const borderClickHandler = (toCountryId) => {
        navigate(`/countries/${toCountryId}`, { state: nanoid() })
    }

    useEffect(() => {
        if (location.pathname !== currentPath) {
            setCurrentPath(location.pathname)
            navigate(`${location.pathname}`, { state: nanoid() })
        }
    }, [location.pathname, countryId])

    useEffect(() => {
        if (countryDetails) {
            setCountry(countryDetails[0])
        }
    }, [countryDetails])

    const {
        borders,
        name,
        flags,
        capital,
        population,
        region,
        subregion,
        tld,
        currencies,
        languages,
        cca3,
    } = country

    const findBorderCountries = (borders) => {
        const borderCountries = borders.map((border) => {
            return (
                countries &&
                countries.find((country) => country.cca3 === border)
            )
        })
        return borderCountries
    }

    if (borders) {
        let borderCountries = findBorderCountries(borders)
        renderedBorderCountries = borderCountries.map((country, index) => {
            return (
                <Button
                    key={index}
                    onClick={() => borderClickHandler(country && country.cca3)}
                    className='px-[1rem] rounded-sm'
                >
                    {country && country.name.common}
                </Button>
            )
        })
    }

    if (name) {
        const nativeNames = Object.entries(name.nativeName)
        nativeName = nativeNames[0][1].common
    }

    if (currencies) {
        const currency = currencies && Object.entries(currencies)[0][1].name
        // console.log(currency)
    }

    if (languages) {
        languageArray =
            languages &&
            Object.entries(languages)
                .map((item) => item[1])
                .join(', ')
        // console.log(languageArray)
    }

    return (
        <div>
            <Button onClick={() => navigate('/')}>Go Back</Button>
            <div className='grid grid-cols-1 md:grid-cols-2'>
                <div>
                    <img src={flags && flags.png} alt='' />
                </div>
                <div>
                    <ul>
                        <li>Capital: {capital && capital}</li>
                        <li>Population: {population && population}</li>
                        <li>Region: {region && region}</li>
                        <li>Native Name: {nativeName}</li>
                        <li>Sub Region: {subregion && subregion}</li>
                        <li>Top Level Domain: {tld && tld[0]}</li>
                        <li>Currencies: {currency && currency}</li>
                        <li>Languages: {languageArray}</li>
                        <li className='flex gap-5'>
                            <div className='flex-2'>Border Countries: </div>
                            <div className='flex flex-1 gap-2 flex-wrap'>
                                {borders && renderedBorderCountries}
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default CountryDetails
