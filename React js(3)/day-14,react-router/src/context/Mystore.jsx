import { createContext, useState } from "react";


export const Mystore = createContext();

export const MystoreProvider = ({ children }) => {
        const [productsData, setProductsData] = useState([])

    return (
        <Mystore.Provider value={{ productsData, setProductsData }}>
            {children}
        </Mystore.Provider>
    )
}