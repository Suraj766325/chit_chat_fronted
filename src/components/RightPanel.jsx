
import { FaCaretSquareDown } from "react-icons/fa";
import React, { useState } from 'react'
import { useSelector } from "react-redux";

function RightPanel({currentFriend,currentFriendAllMessage}) {
    if(!currentFriend) return
    const [media,setMedia]=useState(false)
    const {onlineFriends}=useSelector((state)=>state.chat)
    const active=onlineFriends?.some((ele)=>ele._id.toString()==currentFriend._id.toString() )

  return (
    <div>
        <div className="flex flex-col items-center gap-0 border-b border-gray-300 px-2 py-2">
            <img src={currentFriend.avatar} className="w-12 h-12 rounded-full" />
            {active && <p className="text-green-400">Active</p>}
            <p className="text-xl font-bold ">{currentFriend.name}</p>
        </div>
        <div className="px-2">
            <div className="flex justify-between items-center mt-2">
            <h3 className="font-bold text-md">Customize Chat</h3>
            <FaCaretSquareDown/>
            </div>
            <div className="flex justify-between items-center">
                <h3 className="font-bold text-md">Privacy and Support</h3>
                <FaCaretSquareDown/>
            </div>
            <div>
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-md">Shared Media</h3>
                    <FaCaretSquareDown onClick={()=>{setMedia((state)=>!state)}}/>
                </div>
                <div className={`${media?'':'hidden'} bg-gray-100 flex gap-2 flex-wrap justify-center py-2`}>
                    {currentFriendAllMessage.map((ele)=>{
                        if(ele?.image){
                            return <img src={ele.image} alt="" className="w-[30%] h-[30%]"/>
                            
                        }
                    })}
                </div>
            </div>
        </div>
    </div>
  )
}

export default RightPanel