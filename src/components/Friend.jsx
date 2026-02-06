import { useSelector } from 'react-redux'
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
dayjs.extend(relativeTime)



function Friend({currentFriend,setCurrentFriend,theme,searchFriend}) {
    const { user } = useSelector((state) => state.auth)
    const friends=useSelector((state)=>state.chat.friends)
    const {onlineFriends}=useSelector((state)=>state.chat)
    if(!currentFriend) return null    
    if(!friends?.length) return null    

    
  return (
      <div className={`${theme=='dark'?'bg-[#1d366bdf]':''} w-full flex-1 flex flex-col gap-2 mt-2 overflow-y-auto scrollbar-thin-y`}>
            {friends.map((ele)=>{
                let active=false
                if(onlineFriends && onlineFriends.length>0){
                    active=onlineFriends.some((temp)=>ele._id.toString()==temp._id.toString())
                }
                

                return(<div className={`${ele?.name?.toLowerCase().includes(searchFriend.toLowerCase()) ? '' : 'hidden'} relative flex  items-center hover:bg-blue-600 px-2 gap-2 ${(currentFriend._id.toString()==ele._id.toString())?(theme=='dark'?'bg-[#2a498edf]':'bg-gray-300'):''}`} key={ele._id} onClick={()=>{setCurrentFriend(ele)}}>
                    <div className='bg-teal-400 w-3 h-full rounded-full'></div>
                    {(ele.lastMessage?.senderId!=user._id && ele.lastMessage?.status=='unseen')?<div className='absolute right-5 top-5 bg-emerald-400 w-4 h-4 rounded-full'></div>:null}
                    <div className='relative'>
                        {active && <div className='w-[12px] h-[12px] bg-green-400 rounded-full absolute top-5 left-6 border-gray-200 border-2'></div>}
                        <img src={ele.avatar} alt="" className='w-8 h-8 rounded-full '/>
                    </div>
                    <div className=''>
                        <p className='text-xl  leading-5.5'>{ele.name}</p>
                        {(ele?.lastMessage?.text || ele?.lastMessage?.image) && (<div className={`flex justify-between gap-4 w-auto ${theme=='dark'?'text-gray-300':'text-gray-600'} `}>
                             { ele.lastMessage?.text ? (<p className={` text-sm leading-snug  ${ele.lastMessage.status=='unseen'?'font-bold':''}`}>{ele.lastMessage.text.slice(0,8).padEnd(10,'.')} </p>):(<p className=' text-sm leading-snug '>file........ </p>)} 
                            <p className='text-sm leading-snug '>{dayjs(ele.lastMessage?.createdAt).fromNow()}</p>
                        </div>   )}                     
                    </div>
                </div>)
            })}
          
      </div>
    )
}

export default Friend