import { collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, updateDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../firebase/firebase';

export default function DemoGet() {
    let [products, setProduct] = useState();
    let [item, setItem] = useState({})
    // get all products
    // useEffect(() => {
    //     const fetchData = async () => {
    //         let querySnapshot = await getDocs(collection(db, "products"));
    //         let data = querySnapshot.docs.map(doc => ({
    //             id: doc.id,
    //             ...doc.data()
    //         }))
    //         setProduct(data)
    //     }
    //     fetchData()
    // }, [])

    useEffect(() => {
        const unsubscribe = onSnapshot(
            collection(db, "products"),
            (snapshot) => {
                const data = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setProduct(data);
            }
        );
        return () => unsubscribe(); // cleanup
    }, []);
    
    // get 1 product
    useEffect(() => {
        let detail = onSnapshot(doc(db, "products", "5ZOmKFibGG6VC0qxMkmb"), snap => {
            setItem({ id: snap.id, ...snap.data() })
        })
        return () => detail()
    }, [])
    console.log(item)

    //  deleteProduct
    let deleteProduct = async (id) => {
        await deleteDoc(doc(db, "products", id));
        alert("xóa thành công")
    }
    //  let updateProducts
    let upDateProduct = async (id) => {
        await updateDoc(doc(db, "products", id), {
            name: "Iphone 15 Pro",
            price: 30000000
        })
        alert("update thành công")
    }

    // render product
    let renderData = products?.map((it) => {
        return <div key={it.id} style={{ border: '1px solid gray' }}>
            <h1>{it.name}</h1>
            <h3>{it.price}</h3>
            <h4>{it.category}</h4>
            <button onClick={() => { deleteProduct(`${it.id}`) }}>xóa</button>
            <button onClick={() => upDateProduct(`${it.id}`)}>update</button>
        </div>
    })
    return (
        <div>{renderData}</div>
    )
}
