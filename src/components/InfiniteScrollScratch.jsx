import React, { useState } from "react"
const InfiniteScrollScratch =()=>{
    const [data, setData] = useState([...new Array(40)]);
    const [isLoading, setIsLoading] = useState(false);

    const loadMore=()=>{
        setIsLoading(true);
        setTimeout(()=>{
            setData((prevData)=> [...prevData, ...new Array(10)]);
            setIsLoading(false);
        }, 2000)
    }

    const handleScroll =(e)=>{
        const {scrollTop} =e.target;
        const {clientHeight} =e.target;
        const {scrollHeight} =e.target;

        const remainingHeight = scrollHeight - (scrollTop + clientHeight);
        if(remainingHeight < 20 && !isLoading){
            loadMore();
        }
    }

    return <div onScroll={handleScroll} className="container">
        {
            data.map((_, i)=> <div key={i} className="row">{i+1}</div> )
        }
        {isLoading && <div>Loading...</div>}
    </div>

}

export default InfiniteScrollScratch;