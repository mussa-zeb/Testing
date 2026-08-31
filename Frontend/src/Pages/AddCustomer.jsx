import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AddCustomer = () => {
  const navigate = useNavigate()

  const [enterData, setEnterData] = useState({
Name: "",
  })

  async function GetCustomerApi() {
    const response = await axios.post("http://localhost:4000/Customers/CreateCustomer", enterData)
    console.log(response.data)

    if (response.data.success === true) {
      navigate("/AllCustomer")
    }
  }
  return (

    <div className='h-screen w-screen flex justify-center items-center'>

      <div className='bg-blue-200 h-100 w-150 flex justify-center items-center flex-col gap-3'>

        <h1>Add New Customer</h1>

        <input
          type="text"
          onChange={(event) => setEnterData({ ...enterData, Name: event.target.value })}
          placeholder="e.g. Customer Name"
        />
        


        <button type="button" onClick={GetCustomerApi}>
          Add Customer
        </button>

        </div>

    </div>
  )
}

export default AddCustomer