import { useContext } from "react"
import { ChannelContext } from "../context/ChannelContext"

export const useChannelContext = () => {
    const context = useContext(ChannelContext)

    if (!context) {
        throw new Error(
            "useChannelContext deve ser usado dentro de ChannelContextProvider"
        )
    }

    return context;
}