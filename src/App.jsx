import { useEffect, useState, useRef } from 'react';
import { FaUserAlt,FaEllipsisH ,FaEdit ,FaSignOutAlt} from 'react-icons/fa';
import { CiSearch } from 'react-icons/ci';
import { useDispatch, useSelector } from 'react-redux';
import ActiveFriend from './components/ActiveFriend';
import Friend from './components/Friend';
import MiddlePanel from './components/middlePanel';
import RightPanel from './components/RightPanel';
import { logoutUser, refreshUser } from './services/user.service';
import { useNavigate } from 'react-router-dom';
import { login, logout } from './store/authSlice';
import { getFriend } from './services/friend.service';
import { setFriends, setOnlineFriends } from './store/chatSlice';
import { createDbImage , getDbMessage } from './services/message.service';
import {io} from 'socket.io-client'
import toast from "react-hot-toast";
import useSound from 'use-sound'
import notification from './audio/notification.mp3'
import sending from './audio/sending.mp3'

function App() {
  const [notificationPlay]=useSound(notification)
  const [sendingPlay]=useSound(sending)
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const [currentFriend,setCurrentFriend]=useState('')
  const [rightPanel, setRightPanel] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const [currentFriendNewMessage,setCurrentFriendNewMessage]=useState('')
  const [currentFriendAllMessage,setCurrentFrienAllMessage]=useState([])
  const [typingMessage,setTypingMessage]=useState({senderId:null,receiverId:null,text:''})
  const friends=useSelector((state)=>state.chat.friends)
  const scrollRef=useRef()
  const socket=useRef()
  const [showTheme,setShowTheme]=useState(false)
  const [theme,setTheme]=useState('dark')
  const [searchFriend,setSearchFriend]=useState('')
  const {onlineFriends}=useSelector((state)=>state.chat)

//handleLogout
const handleLogout = async () => {
  try {
    await logoutUser();
  } catch (err) {
    console.log(err);
  }
  // socket band karo
  if (socket.current) {
    socket.current.disconnect();
    socket.current = null;
  }
  // redux clear
  dispatch(logout());
  dispatch(setFriends(null));
  dispatch(setOnlineFriends(null));
  navigate('/login');
};


//SEND IMAGE FIXIN FUTURE
  const sendImage=async(e)=>{
      try{
        const fd=new FormData()
        fd.append('senderId',user._id)
        fd.append('receiverId',currentFriend._id)
        fd.append('image',e.target.files[0])
        const result=await createDbImage(fd)
        const {data}=result.data
        setCurrentFrienAllMessage((state)=>[...state,data.message])
        socket.current?.emit('sendImage',data.message)
      }
      catch(err){
        console.log(err)
      }
      
  }


  const sendMessage=async(e)=>{
    try{
      e.preventDefault()
      if(!currentFriendNewMessage?.trim()) return
      sendingPlay()
      socket.current?.emit('sendTypingMessage',{senderId:user._id,receiverId:currentFriend._id,text:''})
      const obj={
        senderId:user._id,
        senderName:user.name,
        receiverId:currentFriend._id,
        text:currentFriendNewMessage,
        createdAt:new Date().toISOString(),
        status:'unseen'
      }
      //updateLastMessage in redux
      const updatedFriends=friends.map((ele)=>{
        if(ele._id.toString()==obj.receiverId.toString()){
          const temp={...ele,lastMessage:obj}
          return temp
        }
        return ele
      })
      dispatch(setFriends(updatedFriends))

      //setCurrentFrienAllMessage
      setCurrentFrienAllMessage((state)=>[...state,obj])
      socket.current?.emit('sendMessage',obj)
      setCurrentFriendNewMessage('')              
    }
    catch(err){
      console.log(err.response)
    }
  }

  //get all message from db, and change last message as seen and set currentFriendAllMessage
  const retriveMessage=async()=>{
    try{
      const result=await getDbMessage({senderId:user._id,receiverId:currentFriend._id})
      const {data}=result.data
      if(data.length>0) data[data.length-1].status='seen'            
      setCurrentFrienAllMessage(data)
      return data
    }
    catch(err){
      console.log(err.response)
    }
  }

  // typing feature
  const handleCurrentFriendNewMessage=(e)=>{
    setCurrentFriendNewMessage(e.target.value)
    socket.current?.emit('sendTypingMessage',{senderId:user._id,receiverId:currentFriend._id,text:e.target.value})
  }

  // jwt useEffect 
    useEffect(()=>{
      ;(async()=>{
        try{
            const result=await refreshUser()            
            const {data}=result.data
            dispatch(login({
              user:{
                name:data.name,
                email:data.email,
                avatar:data.avatar,
                _id:data._id
              },
              accessToken:data.accessToken
            }))
        }
        catch(err){
          navigate('/login')
        }
      })()
    },[])

  // useEffect first time page reload
  useEffect(()=>{
    if(!user) return
    ;(async function(){
        try{
          // get all friend with last message
          const result=await getFriend()
          const {data}=result.data
          dispatch(setFriends(data))
          //add me in socket & get all active user 
          socket.current=io(import.meta.env.VITE_BACKEND_API)
          socket.current?.emit('addUser',user)
          socket.current?.on('getUser',(data)=>{
          const filterData=data.filter((ele)=>user._id.toString()!=ele._id.toString())
          dispatch(setOnlineFriends(filterData))
          })
          //set current friend
          setCurrentFriend(data[0])
        }
        catch(err){
          console.log(err)
        }
      })()
      return () => {
        socket.current?.disconnect();
      }
  },[user]) 


//socketlistner current friend pe
  useEffect(()=>{
    if(!user || !currentFriend) return
    const handler=(obj)=>{
      const updatedFriends=friends.map((ele)=>{
        if(ele._id.toString()==obj.friendId.toString()){
          const newEle={...ele,lastMessage:{...ele.lastMessage,status:'seen'}}
          return newEle
        }
        else{
          return ele
        }
      })
      dispatch(setFriends(updatedFriends))
    }
    socket.current?.on('receiveSeenMessage',handler)
    return ()=>{
      socket.current?.off('receiveSeenMessage',handler)
    }
  },[currentFriend,friends])

  //current friend change hone pe  
  // useEffect(()=>{      
  //     if(!currentFriend || !friends.length || !user) return
  //   ;(async()=>{
  //     //retrive all message of current friend 'later optimize by pagination'
  //     await retriveMessage()
  //     // redux last message change to seen
  //     const updatedFriends=friends.map((ele)=>{
  //       if(ele._id.toString()==currentFriend._id.toString()){
  //         const newEle={...ele,lastMessage:{...ele.lastMessage,status:'seen'}}
  //         return newEle
  //       }
  //       else{
  //         return ele
  //       }
  //     })
  //     dispatch(setFriends(updatedFriends))
  //     // tell my other sockets, lastMessage is seen      
  //     if(data?.length){
  //       const obj={
  //         messageId:data[data.length-1]?._id,
  //         friendId:currentFriend._id,
  //         myId:user._id
  //       }
  //       socket.current.emit('sendSeenMessage',obj)
  //     }
  //   })()
  // },[currentFriend,friends])
  //GPT
  useEffect(() => {
  if (!currentFriend || !friends.length || !user) return;

  (async () => {

    const data = await retriveMessage(); // FIX 1

    const updatedFriends = friends.map((ele) => {
      if (ele._id.toString() === currentFriend._id.toString()) {
        return {
          ...ele,
          lastMessage: { ...ele.lastMessage, status: 'seen' }
        };
      }
      return ele;
    });

    dispatch(setFriends(updatedFriends));

    if (data?.length) {
      const obj = {
        messageId: data[data.length - 1]?._id,
        friendId: currentFriend._id,
        myId: user._id
      };

      socket.current?.emit('sendSeenMessage', obj);
    }

  })();

}, [currentFriend]); // FIX 2

  
  //auto scroll in current friend chat later optimize pagination
  useEffect(() => {
    if(!currentFriendAllMessage) return 
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentFriendAllMessage]);

    

  useEffect(()=>{
    if(!currentFriend) return 
    const handler=(obj)=>{
      if(obj.senderId.toString()==currentFriend._id.toString()){
        setCurrentFrienAllMessage((state)=>[...state,obj])
      }
      //update redux friendLastMessage
      if(currentFriend._id.toString()==obj.senderId.toString()){
        obj.status='seen'
        const updatedFriends=friends.map((ele)=>{
          if(ele._id.toString()==obj.senderId.toString()){
            const newEle={...ele,lastMessage:obj}
            return newEle
          }
          else{
            return ele
          }
        })
        dispatch(setFriends(updatedFriends))
        //tell db message is seen {addCode}

      }
      else{
        const updatedFriends=friends.map((ele)=>{
          if(ele._id.toString()==obj.senderId.toString()){
            const newEle={...ele,lastMessage:obj}
            return newEle
          }
          else{
            return ele
          }
        })
        dispatch(setFriends(updatedFriends))
        toast.success(`${obj.senderName} sent new messages`)
        notificationPlay()                  
      }
    }
    socket.current?.on('receiveMessage',handler)
    socket.current?.on('receiveImage',handler)

    return ()=>{
      socket.current?.off('receiveMessage',handler)
      socket.current?.off('receiveImage',handler)
    }
  },[currentFriend,friends])






//IMAGE USEEFFECT USE IN FUTURE
    useEffect(()=>{
      if (!user || !currentFriend) return;
      const handler=(obj)=>{
        if(currentFriend._id.toString()==obj.receiverId.toString()) setCurrentFrienAllMessage((prev) => [...prev, obj])
      }
      
      socket.current?.on('receiveMyMessage',handler)
      socket.current?.on('receiveMyImage',handler)
      return ()=>{
        socket.current?.off('receiveMyMessage',handler)
        socket.current?.off('receiveMyImage',handler)
      }
    },[user,currentFriend])


  //Typing message feature
  useEffect(()=>{
    if (!user || !currentFriend) return;
    const handleTypingMessage=(obj)=>{
      if(obj.senderId.toString()==currentFriend._id.toString()){
        setTypingMessage(obj)
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    socket.current?.on('receiveTypingMessage',handleTypingMessage)
    return ()=>{
      socket.current?.off('receiveTypingMessage',handleTypingMessage)
    }
  },[currentFriend])

    
    return (
        <div className={`${theme=='dark'?'bg-[#041a4bdf] text-white':''} `}>
          <div className={`grid h-screen ${rightPanel ? 'grid-cols-[25%_1fr_25%]' : 'grid-cols-[25%_1fr]'} `}>



            {/* left panel */}
            <div className="border border-r border-gray-300  py-2 w-full h-full min-h-0 min-w-0 flex flex-col">
             <div className='px-2'>
                <div className="flex items-center justify-between w-full ">
                    <div className="flex items-center gap-2">
                        {user?.avatar ? (<img src={user.avatar} alt="" className="w-8 h-8 rounded-full" />) : (<FaUserAlt className="w-8 h-8 rounded-full" />)}
                        <h1 className="text-xl font-bold">Hi {user?.name}</h1>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="p-1.5 rounded-full bg-gray-300 cursor-pointer" onClick={() => setShowTheme(prev => !prev)}><FaEllipsisH /></div>
                        {showTheme && (
                          <div className="absolute left-[-55px] top-7 z-10 bg-gray-500 flex flex-col w-30 px-2 py-1 gap-1 rounded-md">
                            <div className="flex justify-between items-center">
                              <label htmlFor="light">Light</label>
                              <input type="radio" name="theme" id="light" checked={theme === "light"} onChange={() => setTheme("light")}/>
                            </div>

                            <div className="flex justify-between items-center">
                              <label htmlFor="dark">Dark</label>
                              <input type="radio"  name="theme" id="dark" checked={theme === "dark"} onChange={() => setTheme("dark")}/>
                            </div>

                            <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-600 px-1 py-1 rounded" onClick={handleLogout}><FaSignOutAlt /> Logout</div>

                          </div>
                        )}
                      </div>

                      {/* Edit Button */}
                      <div className="p-1.5 rounded-full bg-gray-300 cursor-pointer">
                        <FaEdit />
                      </div>
                    </div>

                </div>
                <div className='flex items-center justify-between w-full bg-gray-300 rounded-4xl px-1 mt-2 ' >
                  <CiSearch className=' text-2xl'/>
                  <input type="text" className={`pl-2 py-1 flex-1 outline-none ${theme=='dark'?'text-black':''}`} placeholder='Search' onChange={(ele)=>setSearchFriend(ele.target.value)}/>
                </div>
              </div> 
                <Friend currentFriend={currentFriend} setCurrentFriend={setCurrentFriend} theme={theme} searchFriend={searchFriend}/>
                
            </div>



            {/* Middle panel */}
              <div className=" border-r border-gray-300 ">
                <MiddlePanel rightPanel={rightPanel} setRightPanel={setRightPanel} currentFriend={currentFriend} currentFriendNewMessage={currentFriendNewMessage} handleCurrentFriendNewMessage={handleCurrentFriendNewMessage} currentFriendAllMessage={currentFriendAllMessage} sendMessage={sendMessage} scrollRef={scrollRef} sendImage={sendImage} typingMessage={typingMessage} theme={theme}/>
              </div>



            {/* Right panel */}
              <div className={` border-r border-gray-300  ${rightPanel ? '' : 'hidden'}`}>
                <RightPanel currentFriend={currentFriend} currentFriendAllMessage={currentFriendAllMessage}/>
              </div>
          </div>
  
        </div>
    );
}

export default App;
