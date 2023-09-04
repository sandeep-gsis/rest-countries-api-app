import classNames from 'classnames'

const Section = ({ children, className }) => {
    const classes = classNames('mt-8', className)
    return <section className={classes}>{children}</section>
}
export default Section
