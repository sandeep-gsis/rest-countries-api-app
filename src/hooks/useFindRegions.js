import { useEffect } from 'react'

const useFindRegions = (countries) => {
    if (countries) {
        // Find all the regions in the array and store it in the new regionsArray
        let regions = countries.map((country) => {
            return country.region
        })

        // Convert the regions into a new Set (which will make the array items unique) and then use the spread operator to convert the set into an array again
        return [...new Set(regions)]
    }
}
export default useFindRegions
