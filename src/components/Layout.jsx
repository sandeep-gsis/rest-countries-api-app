const Layout = ({ children }) => {
    return (
        <section className='min-h-screen w-screen bg-grey-1 dark:bg-blue-9 text-blue-8 dark:text-white'>
            <div className='mx-auto max-w-[90%] md:max-w-[80%]'>{children}</div>
        </section>
    )
}
export default Layout
