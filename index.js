require('dotenv').config();
const express =  require('express')//also we can use import
const app =  express();
const port =  3000

app.get("/",(req,res) => {
    res.send("hello World"
    )
})

app.listen(process.env.PORT,() => {
    console.log(`Example listening on port ${port}`)
})