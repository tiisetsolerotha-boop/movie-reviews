import React, { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

export default function ReviewForm({ movieId }){
  const [text, setText] = useState('')
  const [rating, setRating] = useState(5)

  const submit = async (e) => {
    e.preventDefault()
    await addDoc(collection(db, 'reviews'), {
      movieId,
      text,
      rating: Number(rating),
      author: 'Student',
      createdAt: serverTimestamp()
    })
    setText('')
    setRating(5)
    alert('Review submitted!')
  }

  return (
    <form onSubmit={submit} className="mt-3">
      <div className="mb-2">
        <label>Rating</label>
        <select value={rating} onChange={e=>setRating(e.target.value)} className="form-select">
          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      <div className="mb-2">
        <label>Review</label>
        <textarea className="form-control" value={text} onChange={e=>setText(e.target.value)} required/>
      </div>
      <button className="btn btn-primary">Submit Review</button>
    </form>
  )
}
