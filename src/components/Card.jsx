import Panel from './Panel'
import classNames from 'classnames'

const Card = ({
    children,
    imgTop,
    title,
    cardImg,
    cardImgAlt,
    className,
    onClick,
}) => {
    const classes = classNames(
        'flex flex-col priority:px-0 priority:py-0 priority:pb-8 overflow-hidden gap-5',
        className
    )
    return (
        <Panel className={classes} onClick={onClick}>
            {imgTop && (
                <img
                    className='object-fit aspect-[16/9] w-full'
                    src={cardImg}
                    alt={cardImgAlt}
                />
            )}

            <div className='px-4'>
                <h2 className='font-semibold text-2xl md:text-xl'>{title}</h2>
                {children}
            </div>
        </Panel>
    )
}
export default Card
