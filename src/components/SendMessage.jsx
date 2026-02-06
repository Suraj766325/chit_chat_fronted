import React from 'react'
import { FaPlusCircle, FaFileImage, FaGift, FaPaperPlane, FaHeart } from 'react-icons/fa'
function SendMessage({currentFriendNewMessage,handleCurrentFriendNewMessage,sendMessage,sendImage,theme}) {
  return (
    <>
        <div className='w-full flex gap-4 items-center px-2 py-2' >
            <div className='relative'>
                <div className='absolute top-[-22px] left-0 pb-9 opacity-0 hover:opacity-60'>
                    <span className=' text-nowrap bg-gray-900 text-white text-sm px-0.5 '>Add Files</span>
                </div>
                <FaPlusCircle className='text-xl'/>
            </div>
            <div className='relative'>
                <label htmlFor='file' className='absolute top-[-22px] left-0 pb-5  opacity-0 hover:opacity-60'>
                    <span htmlFor='file' className=' text-nowrap bg-gray-900 text-white text-sm px-0.5 '>Add Image</span>
                    <input type="file"  id="file"  className='hidden' onChange={sendImage}/>
                </label>
                <FaFileImage className='text-xl'/>
            </div>
            
            <form onSubmit={sendMessage} className=' flex-1 flex bg-gray-300 rounded-2xl px-3 py-1 items-center gap-2'>
                <input type="text" className={`flex-1 outline-none ${theme=='dark'?'text-black':''}`} value={currentFriendNewMessage} onChange={handleCurrentFriendNewMessage}/>
                <button type='submit'><FaPaperPlane /></button>
            </form>
            <div className='relative'>
                <div className='absolute top-[-22px] left-0 pb-9 opacity-0 hover:opacity-60'>
                    <span className=' text-nowrap bg-gray-900 text-white text-sm px-0.5 '>Gift</span>
                </div>
                <FaGift className='text-xl'/>
            </div>
        </div>
        
    </>
  )
}

export default SendMessage