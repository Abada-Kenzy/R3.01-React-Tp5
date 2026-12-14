
export default function Pain({children, garniture}) {
    return(
        <div className={`pain garniture--${garniture}`}>{children}</div>
    )
}


