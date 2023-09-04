import classNames from 'classnames'

const Panel = ({ children, className, onClick }) => {
    const classes = classNames(
        'rounded-md relative py-5 px-8  rounded-lg dark:bg-blue-6 bg-white shadow-md dark:text-white text-grey-6',
        className
    )
    return (
        <div className={classes} onClick={onClick}>
            {children}
        </div>
    )
}
export default Panel
