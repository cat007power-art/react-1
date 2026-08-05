import { useEffect, useState } from "react";

const useFetch = <T,>(url: string, defaultValue: T) => {

    const [obj, setObj] = useState<T>(defaultValue);


    useEffect(() => {
        fetch(url)
            .then((res) => res.json())
            .then((data) => {
                setObj(data);
            })
            .catch((err) => {
                console.error("Fetch error:", err);
            });
    }, [url]);

    return obj;
};

export default useFetch;