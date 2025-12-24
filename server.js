const express = require('express')
const app = express()
app.listen(3000)

app.get('/about',function(req,res){
    res.sendFile(__dirname + '/views/about.html')
})

app.get('/',function(req,res){
    res.sendFile(__dirname + '/views/index.html')
})

app.get('/test',function(req,res){
    res.sendFile(__dirname + '/views/test.html')
})