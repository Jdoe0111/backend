import useTranslation from "./useTranslation"

const getLabel = (section: string) => {
    const t = useTranslation(section)
    return t(section)
}

export default getLabel