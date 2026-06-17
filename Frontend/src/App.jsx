import Notecard from "./Components/Notecard"
function App() {


  const notes = [{
    Title : "Head 1 " ,
    Discription : "details one "
  },
  {
    Title : "Head 2 is he bes eadingg in  " ,
    Discription : "details 2"
  },
  {
    Title : "Head 3" ,
    Discription : "details 3"
  },
  {
    Title : "Head 3" ,
    Discription : "details 3"
  },
  {
    Title : "Head 3" ,
    Discription : "details 3"
  },
  {
    Title : "Head 4" ,
    Discription : "details 4"
  }]


  return (
    <div className="bg-[#212121] min-h-screen min-w-screen text-amber-50 ">
      <div className=" flex justify-between">
        <button className="active:scale-98 border-2 w-[30%] border-fuchsia-500 bg-fuchsia-500 text-white rounded-2xl m-3 p-2  ">Add New</button>
        <button className="active:scale-98 border-2 w-[30%] border-fuchsia-500 bg-fuchsia-500 text-white rounded-2xl m-3 p-2  ">Completed </button>
        <button className="active:scale-98 border-2 w-[30%] border-fuchsia-500 bg-fuchsia-500 text-white rounded-2xl m-3 p-2  ">Pending</button>
      </div>
        <div className="flex flex-wrap justify-start" >
        {notes.map((note, index) => {return(
            <Notecard  key={index} Title={note.Title} Discription={note.Discription} />
        )
        })}
      </div>
    </div>
  )
}

export default App
