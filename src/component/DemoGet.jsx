import { collection, getDoc, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../firebase/firebase';

export default function DemoGet() {
    let [products, setProduct] = useState();
    useEffect(() => {
        const fetchData = async () => {
            let querySnapshot = await getDocs(collection(db, "products"));
            let data = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            setProduct(data)
        }
        fetchData()
    }, [])
    
    let renderData = products?.map((it)=>{
        return <div key={it.id}>
            <h1>{it.name}</h1>
            <h3>{it.price}</h3>
            <h4>{it.category}</h4>
        </div>
    })
    return (
        <div>{renderData}</div>
    )
}
