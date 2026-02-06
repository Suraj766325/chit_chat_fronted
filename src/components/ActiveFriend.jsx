import { useSelector } from 'react-redux'
function ActiveFriend({setCurrentFriend}) {
    const {onlineFriends}=useSelector((state)=>state.chat)
  return (
    <div className='flex w-full overflow-x-auto mt-2 gap-2 scrollbar-thin-x px-2 '>
        {
            onlineFriends.map((ele)=>(
                <div className='flex flex-shrink-0' key={ele._id} onClick={()=>{setCurrentFriend(ele)}}>
                    <img src={ele.avatar} alt="" className='w-7 h-7 rounded-full'/>
                    <div className='w-[10px] h-[10px] bg-green-400 rounded-full relative top-[18px] left-[-10px]'></div>
                </div>
            ))
        }
    </div>
  )
}

export default ActiveFriend