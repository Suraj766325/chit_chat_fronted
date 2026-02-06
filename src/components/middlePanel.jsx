import React from 'react'
import { FaPhoneAlt,FaVideo,FaRocketchat }  from 'react-icons/fa'
import Message from './Message'
import SendMessage from './SendMessage'
import { useSelector } from 'react-redux'
function MiddlePanel({rightPanel,setRightPanel,currentFriend,currentFriendNewMessage,handleCurrentFriendNewMessage,currentFriendAllMessage,sendMessage,scrollRef,sendImage,typingMessage,theme}) {
  const {onlineFriends}=useSelector((state)=>state.chat)
  if(!currentFriend)  return
  const active=onlineFriends?.some((ele)=>ele._id.toString()==currentFriend._id.toString())
  return (
    <>
      <div className='flex w-full h-screen flex-col min-h-0 '>

      {/* top section */}
        <div className='flex justify-between w-full border-b border-gray-300 px-2 py-2'>
          <div className='flex gap-2'>
            <div className='relative'>
                <img src={currentFriend.avatar} alt="" className='w-8 h-8 rounded-full'/>
                {active && <div className='w-[10px] h-[10px] bg-green-400 rounded-full absolute top-[22px] left-[22px]'></div>}

            </div>

            <h1 className='font-bold text-xl'>{currentFriend.name}</h1>
          </div>
          <div className='flex gap-2 items-center'>
            <div className='p-1.5 rounded-full bg-gray-300'> <FaPhoneAlt/></div>
            <div className='p-1.5 rounded-full bg-gray-300'> <FaVideo/></div>
            <div className='p-1.5 rounded-full bg-gray-300' onClick={()=>{setRightPanel((state)=>!state)}}> <FaRocketchat/></div>
          </div>    
        </div>


        {/* message Section */}
        <Message currentFriend={currentFriend} currentFriendAllMessage={currentFriendAllMessage} scrollRef={scrollRef} typingMessage={typingMessage} theme={theme}/>



        {/* senMessage section */}
        <SendMessage currentFriend={currentFriend} currentFriendNewMessage={currentFriendNewMessage} handleCurrentFriendNewMessage={handleCurrentFriendNewMessage} sendMessage={sendMessage} sendImage={sendImage} theme={theme}/>
      </div>
    </>
  )
}

export default MiddlePanel