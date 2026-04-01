import React, { useState } from 'react';

const App = () => {

  const [title, settitle] = useState("");
  const [detail, setdetail] = useState("");

  const [task, settask] = useState([]);

  let submitHandler = (elem) => {
    elem.preventDefault();

    let newText = [...task];
    newText.push({title,detail})
    settask(newText)
    console.log(newText);
    settitle("")
    setdetail("")
  }

  let deleteTask = (idx)=>{
    let copyTask = [...task];
    copyTask.splice(idx , 1)

    settask(copyTask);
  }

  return (
    <div className='bg-black text-white flex flex-col gap-2 justify-evenly overflow-y-auto scroll-auto sm:overflow-hidden sm:gap-10 lg:grid lg:grid-cols-2 sm:justify-between h-screen w-screen box-border'>
      <form onSubmit={(elem) => {
        submitHandler(elem);
      }} className='flex pt-10 px-10 gap-4 flex-col h-1/2 w-full'>
        <h1 className='text-white text-5xl py-4'>Add Notes</h1>

        {/* First Title */}
        <label>
          <input onChange={(elem) => {
            settitle(elem.target.value);
          }} className='outline-none border-2 w-full border-amber-50 px-5 py-2 rounded' type="text" placeholder='Enter Your Task' value={title} required/> 
        </label>

        <label >
          <textarea onChange={(elem) =>{
            setdetail(elem.target.value)
          }} className='outline-none w-full border-2 border-amber-50  rounded h-30 py-2 px-5' type="text" placeholder='Enter Your Task' value={detail} required/>
        </label>

        <button className=' bg-white active:bg-black active:text-white rounded text-black py-3'>Add Note</button>
      </form>


      <div className='h-52 sm:h-full w-full sm:overflow-y-auto sm:border-l-2 px-8 pb-8'>
        <h1 className='w-full text-5xl text-centern py-4'>Your Notes</h1>
        <div className='h-fit lg:h-full w-full px-6 lg:flex-wrap lg:p-0 flex overflow-x-auto lg:overflow-none gap-10 '>
          {task.map((elem , idx) =>{

            return <div key={idx} className="flex flex-col justify-between bg-cover container w-45 h-58 shrink-0 py-5 px-4 rounded-2xl text-black bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <h2 className='text-[0.8em] overflow-x-auto uppercase font-bold'>{elem.title}</h2>
              <p className='pb-20 overflow-y-auto'>{elem.detail}</p>
              <button onClick={()=>{
                deleteTask(idx)
              }} className='bg-red-500 text-white text-l rounded'>Delete</button>
            </div>
          })}
         
        </div>
      </div>
    </div>


  );
}

export default App;