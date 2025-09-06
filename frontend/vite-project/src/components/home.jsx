import React from "react"
import { useNavigate } from "react-router-dom";
import VideoCall from "./vdoCall";
export default function Home(){

  const [UniqueID,setUniqueID] = React.useState('');
  const navigate = useNavigate();


  const handleChange= ()=>{

    const newRoom = `consult_${Date.now()}`; // unique room name
    setUniqueID(newRoom);

  }
    return(

        
        <>

        {!UniqueID ?  ( <div className="bg-gray-100 flex items-center justify-center min-h-screen">
        <button onClick= {handleChange} className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center gap-2 transition-colors duration-200 shadow-lg hover:shadow-xl">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            Video Call
        </button>
    </div>):(
        <>
        <VideoCall UniqueId={UniqueID} />
        <p>Share this link with the doctor: https://meet.jit.si/{UniqueID}</p>
      </>
    )
        }
        </>
      
    );

}