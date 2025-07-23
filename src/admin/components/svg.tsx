import { useEffect, useRef } from "react"

const Svg = ({ url, className }: { url: string, className?: string }) => {
    const divRef = useRef<HTMLDivElement | null>(null)
    useEffect(() => {
        ( async () => {
            const response = await fetch(url)
            const svg = await response.text()
            if (response.ok && divRef.current) divRef.current.innerHTML = svg
        })()
    }, [url])
    return (
        <div ref={ divRef } className={ className }></div>
    )
}

export default Svg