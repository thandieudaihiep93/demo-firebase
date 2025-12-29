import React from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import {useFormik} from "formik"
export default function Demo() {
    const addProduct = async (value) => {
        await addDoc(collection(db, "products"), {
            name: value.name,
            price: Number(value.price),
            category:value.category,
        });
        alert("thêm thành công");
    };
     let formik = useFormik({
        initialValues:{
            name:"",
            price:"",
            category:""        
        },
        onSubmit:(value)=>{
            addProduct(value)
        }
     })
    return (
        <div>
            <form onSubmit={formik.handleSubmit} action="">
                <label htmlFor="">Tên sản phẩm</label>
                <input onChange={formik.handleChange} name="name" type="text"  id="" />
                <label htmlFor="">Giá sản phẩm</label>
                <input onChange={formik.handleChange} type="text" name="price" id="" />
                <label htmlFor="">chủng loại sp</label>
                <input onChange={formik.handleChange} type="text" name="category" id="" />
                <button type="submit">Add data</button>
            </form>
            {/* <button onClick={() => { addProduct() }}>Add products </button> */}
        </div>
    );
}
