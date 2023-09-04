import axios from 'axios'
import { useState, useEffect } from 'react'

export default function useFetchData(url = '') {
    const [data, setData] = useState(null)
    const [isPending, setIsPending] = useState(false)
    const [error, setError] = useState(null)

    let fetchData = async () => {
        setIsPending(true)

        try {
            const response = await axios.get(url)

            let data = await response.data
            setData(data)
            setIsPending(false)
            setError(null)
        } catch (error) {
            setError(`${error}`)
            setIsPending(false)
        }
    }
    useEffect(() => {
        fetchData()
    }, [url])
    return { data, isPending, error, fetchData }
}
