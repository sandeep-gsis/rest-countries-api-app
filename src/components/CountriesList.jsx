import { useContext, useEffect, useState } from 'react'
import { AppContext } from '../contexts/AppContextProvider'
import Section from './Section'
import Card from './Card'
import { useNavigate } from 'react-router'
import useFetchData from '../hooks/useFetchData'
import useSetUrl from '../hooks/useSetUrl'
import { nanoid } from 'nanoid'

const CountriesList = () => {
    const {
        inputValue,
        setInputValue,
        selectedRegion,
        setSelectedRegion,
        baseUrl,
        requiredFields,
    } = useContext(AppContext)

    const navigate = useNavigate()

    let { url } = useSetUrl()

    console.log('Axios Call CountriesList')
    const { data: countries, isPending, error } = useFetchData(url)

    const renderedCountries =
        countries &&
        countries.map((countryData) => {
            const {
                name: { common: name },
                flags: { png: flagImg },
                cca3,
                region,
                capital,
                population,
            } = countryData
            return (
                <Card
                    key={cca3}
                    imgTop
                    title={name}
                    cardImg={flagImg}
                    cardImgAlt={`Flag of ${name}`}
                    className='pb-10'
                    onClick={() =>
                        // navigate(`/countries/${cca3}`, { state: { countryData } })
                        navigate(`/countries/${cca3}`, { state: nanoid() })
                    }
                >
                    <div className='text-lg md:text-sm mt-3 flex flex-col gap-1'>
                        <p>
                            Population:{' '}
                            <span className='dark:text-white/50'>
                                {population}
                            </span>
                        </p>
                        <p>
                            Region:{' '}
                            <span className='dark:text-white/50'>{region}</span>
                        </p>
                        <p>
                            Capital:{' '}
                            <span className='dark:text-white/50'>
                                {capital}
                            </span>
                        </p>
                    </div>
                </Card>
            )
        })

    return (
        <Section className='px-10 md:px-0'>
            <div>Countries List</div>
            <div className='grid grid-col-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-20'>
                {renderedCountries}
            </div>
        </Section>
    )
}
export default CountriesList
