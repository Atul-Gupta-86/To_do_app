import React from 'react'
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { GrCompliance } from "react-icons/gr";



const Notecard = ({Title, Discription}) => {
  return (
    <div  className='relative border-white w-70 border-2 text-white rounded-2xl bg-transparent m-2 p-3 '>
    <h2>{Title}</h2>
    <p>{Discription}</p>
    <button className= 'active:scale-80 absolute top-3 right-3 bg-red-600 rounded p-0.5 text-xs'><MdDelete/></button>
    <button className= 'active:scale-80 absolute top-3 right-8 bg-red-600 rounded p-0.5 text-xs'><CiEdit /> </button>
    <button className= 'active:scale-80 absolute bottom-3 right-3 bg-red-600 rounded p-0.5 text-xs'><GrCompliance />
 </button>
    </div>
  )
}

export default Notecard