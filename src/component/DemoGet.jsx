import { collection, deleteDoc, doc, getDoc, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../firebase/firebase';

export default function DemoGet() {
    let [products, setProduct] = useState();
    // get all product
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
    
    //  deleteProduct
    let deleteProduct =async (id)=>{
        await deleteDoc(doc(db,"products",id));
        alert("xóa thành công")
    }

    // render product
    let renderData = products?.map((it)=>{
        return <div key={it.id} style={{border:'1px solid gray'}}>
            <h1>{it.name}</h1>
            <h3>{it.price}</h3>
            <h4>{it.category}</h4>
            <button onClick={()=>{deleteProduct(`${it.id}`)}}>xóa</button>
        </div>
    })
    return (
        <div>{renderData}</div>
    )
}
