require('dotenv').config()
const express = require('express')
const axios = require('axios')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const OMDB = process.env.OMDB_API_KEY

app.get('/api/search', async (req,res)=>{
  const q = req.query.query || 'batman'
  const r = await axios.get(`http://www.omdbapi.com/?apikey=${OMDB}&s=${encodeURIComponent(q)}`)
  res.json(r.data)
})

app.get('/api/movie', async (req,res)=>{
  const id = req.query.id
  const r = await axios.get(`http://www.omdbapi.com/?apikey=${OMDB}&i=${id}&plot=full`)
  res.json(r.data)
})

app.listen(5000, ()=>console.log('✅ Backend running on port 5000'))
