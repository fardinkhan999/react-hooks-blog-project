import React from 'react'
import { FaBookmark } from 'react-icons/fa';

export default function Datas({data, handlBookMark,  handleReadTime}) {
    const {cover_photo, title, author_img, author, posted_date, reading_time } = data ;
  return (
    <div>
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={cover_photo}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className='flex justify-between items-center '>
        <h2 className='text-2xl'>{author}</h2>
         <div className="avatar avatar-placeholder">
  <div className="bg-neutral text-neutral-content w-12 rounded-full">
    <span><img src={author_img} alt=""  /></span>
  </div>
</div>
    </div>
    <div>
        <p className="card-title">{title}</p>

      <div className='flex mt-4'>
          {
            data.hashtag.map((has, index) => <p key={index} className='font-bold'>{has}</p>)
        }
      </div>
    </div>
    <div className="flex gap-50 items-center">
      <button className="btn btn-primary" onClick={ () => handleReadTime (data.reading_time,data.id)}>mark as read</button>
      <button className='text-3xl' onClick={() => handlBookMark(data)}><FaBookmark /></button>
    </div>
  </div>
</div>
        </div>
    </div> 
  )
}
