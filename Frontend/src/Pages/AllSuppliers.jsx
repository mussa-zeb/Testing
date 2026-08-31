import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const AllSuppliers = () => {
    const [dataState, setDataState] = useState([])

    async function HittingApiToGetData() {
        let response = await axios.get("http://localhost:4000/Suppliers/GetAllSupplier")
        setDataState(response.data.data)
        console.log(response.data.data)
    }

    useEffect(() => {
        HittingApiToGetData()
    }, [])

    return (
        <div className='h-screen w-screen flex justify-center items-center'>
            <div className='bg-blue-200 h-100 w-150 flex justify-center items-center flex-col gap-3'>
                <h1>All Suppliers</h1>

                <div>
                    {dataState.map((eachData) => {
                        return (
                            <div className='bg-amber-200'>
                                <h2 className='text-black text-2xl'>
                                    {eachData.Name}
                                </h2>
                            </div>
                        )
                    })}
                </div>
                <Link to="/AddSuppliers">
                    <button className='bg-gray-400'>Add New Supplier</button>
                </Link>
            </div>
        </div>
    )
}

export default AllSuppliers