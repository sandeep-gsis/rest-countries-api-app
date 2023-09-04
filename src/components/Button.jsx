import classNames from 'classnames'

const Button = ({ primary, children, className, onClick }) => {
    const classes = classNames('shadow-md dark:bg-blue-6 rounded-md', className)
    return (
        <button onClick={onClick} className={classes}>
            {children}
        </button>
    )
}
export default Button
