import React, { useEffect, useState } from 'react'
import Datas from './Datas'


export default function LoadData() {
  const [Data, setData] = useState([])
  const [bookMark, setBookMark] = useState([])
  const [readTime, setReadTime] = useState(0)

  useEffect(() => {
    fetch('./blog.json')
      .then(res => res.json())
      .then(data => setData(data))
  }, [])

  const handlBookMark = (data) => {
    const newBookMark = [...bookMark, data];
    setBookMark(newBookMark)
  }

  const handleReadTime = (time, id) => {
    const newTime = readTime+parseInt(time);
    setReadTime(newTime)
    handleRemoveBookMark(id)
  }

  const handleRemoveBookMark = (id) =>{
     const removeBookMark =bookMark.filter((mark) => mark.id !==id)
     setBookMark(removeBookMark)
  }

  return (
<div className="flex gap-8 px-10 py-5">
  
  {/* LEFT SIDE: Blogs and Header */}
  <div className="w-2/3">
    <div className='text-2xl font-bold mb-6'>
      <h1>Load Data : {Data.length}</h1>
    </div>

    {/* The grid should be inside this w-2/3 div */}
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
      {
        Data.map(data => (
          <Datas
            key={data.id}
            data={data}
            handlBookMark={handlBookMark}
            handleReadTime={handleReadTime}
          />
        ))
      }
    </div>
  </div>

  {/* RIGHT SIDE: Sidebar (Reading time and Bookmarks) */}
  <div className='w-1/3'>
    <div className='bg-gray-100 p-6 rounded-xl border border-purple-400 sticky top-5'>
      <div className='text-xl font-bold mb-4 text-purple-700 bg-purple-100 p-4 rounded-lg'>
         <h1>Reading Time : {readTime} min</h1>
      </div>
      
      <div className='bg-gray-200 p-4 rounded-lg'>
        <h1 className='text-xl font-bold mb-4'>Bookmarked Count : {bookMark.length}</h1>
        {
          bookMark.map((book, index) => (
            <p key={index} className='bg-white text-black p-4 mb-3 rounded-lg shadow-sm font-semibold'>
              {book.title}
            </p>
          ))
        }
      </div>
    </div>
  </div>

</div>

  )
}
