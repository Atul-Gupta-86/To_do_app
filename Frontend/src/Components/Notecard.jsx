import React from 'react'
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { GrCompliance } from "react-icons/gr";



const Notecard = ({Title, Discription}) => {

  const butttonloging = function () {
    console.log("Button clicked");
    
  }

  return (
    <div  className='relative h-60 bg-gray-500 border-white w-70 border-2 text-white rounded-2xl m-2 p-3 '>
      <h2 className='relative bg-neutral-600 p-2 flex items-center rounded-xl h-1/5 border-2 m-0 overflow-x-auto '>{Title}
        <button onClick={butttonloging} className= 'active:scale-50 absolute top-1/3 right-2 bg-mauve-700 rounded p-0.5 text-xs'><MdDelete/></button>
        <button onClick={butttonloging} className= 'active:scale-50 absolute top-1/3 right-7 bg-mauve-700 rounded p-0.5 text-xs'><CiEdit /></button>
      </h2>
      <p className='relative h-4/5 p-2 rounded-2xl border-2 mt-1 overflow-hidden'>{Discription}      
        <button onClick={butttonloging} className= 'active:scale-50 absolute bottom-5 right-4 bg-mauve-700 rounded p-0.5 text-xs'> <GrCompliance/></button>
        <button onClick={butttonloging} className= 'active:scale-50 absolute bottom-5 left-4 bg-mauve-700 rounded p-0.5 text-xs'>Open</button>
      </p>
    </div>
  )
}

export default Notecard