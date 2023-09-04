import Layout from './components/Layout'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import FormSection from './components/FormSection'
import CountryDetails from './pages/CountryDetails'
import { useContext } from 'react'
import { AppContext } from './contexts/AppContextProvider'

import { Routes, Route } from 'react-router'

function App() {
    const { isDarkMode } = useContext(AppContext)
    return (
        <>
            <div className={isDarkMode ? 'dark' : 'light'}>
                <Layout>
                    <Header />
                    {/* <FormSection /> */}
                    <Routes>
                        <Route path='/' element={<HomePage />} />
                        <Route
                            path='/countries/:countryId'
                            element={<CountryDetails />}
                        />
                    </Routes>
                </Layout>
            </div>
        </>
    )
}

export default App
