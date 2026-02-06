import { useSelector } from 'react-redux'
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
dayjs.extend(relativeTime)


function Message({currentFriend,currentFriendAllMessage,scrollRef,typingMessage,theme}) {
    const {user}=useSelector((state)=>state.auth)
    const lastIndex=currentFriendAllMessage.length-1
    if(!user) return
    if(currentFriendAllMessage.length>0){
        return (
            <>
            <div className='relative flex-1 flex flex-col gap-1 overflow-y-auto scrollbar-thin-y px-2 py-2 text-white border-b border-gray-300 text-sm leading-snug'>
                
                {currentFriendAllMessage.map((ele,index)=>{
                    let same=false;
                    if(user?._id.toString()==ele.senderId.toString()) same=true;
                    return (<div ref={scrollRef} className={`flex ${(same)?'justify-end':'justify-start gap-1 '}`} key={index}>
                        {!same && <img src={currentFriend.avatar} alt="" className='w-6 h-6 rounded-full'/>}
                        <div className='max-w-[70%]'>
                            <div className='bg-blue-600 px-2 py-0.5 rounded-lg'>
                                {(ele?.text)? <p>{ele.text}</p>: <img src={ele.image} width={200} className='rounded-md'/>}
                                
                            </div>
                            {!same?(<p className={`${theme=='dark'?'text-gray-200':'text-gray-600'} text-[10px] text-left`}>{dayjs(ele.createdAt).fromNow()}</p>):(
                                <div className='flex w-full justify-end'>
                                    {/* seen icon */}
                                    {/* {(index==lastIndex && ele.status=='seen') && <img src={currentFriend.avatar} alt="" className='w-3 h-3 rounded-full mt-0.5 mr-0.5'/>} */}
                                    <p className={`${theme=='dark'?'text-gray-200':'text-gray-600'} text-[10px] `}>{dayjs(ele.createdAt).fromNow()}</p>

                                    </div>
                            )}
                            
                        </div>
                    </div>)
                })}
                {(typingMessage.text && typingMessage?.senderId?.toString()==currentFriend?._id.toString()) && <div ref={scrollRef} className={`flex justify-start gap-1 `} >
                        <img src={currentFriend.avatar} alt="" className='w-6 h-6 rounded-full'/>
                        <div className='max-w-[70%]'>
                            <p className='text-gray-400'>Typing.....</p>    
                        </div>
                </div>}
            </div>
            </>
        )
    }
    else{
        return (
            <div className='flex-1'>
                <div className='flex justify-center items-center flex-col'>
                    <img src={currentFriend.avatar} alt="" className='w-40 h-40 rounded-full'/>
                    <p className='text-xl font-bold '>You are connected with {currentFriend.name} </p>
                    <p>Start chatting.......</p>
                </div>
            </div>
        )
    }
  
}

export default Message
