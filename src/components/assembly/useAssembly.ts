import {useEffect, useState} from "react";
import {getNewFormatCalendar} from "@/lib/simulationApi";


export const useAssembly = () => {
    const [assemblies, setAssemblies] = useState<any[] | null>();
    const info = {
        partnerId: 14,
        productId: 102
    }

    useEffect(() => {
        getNewFormatCalendar(info).then(({data}) => {
            setAssemblies(data);
        })
    }, []);

        return {
            assemblies
        }
}