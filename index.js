const express = require("express")
const users = require("./MOCK_DATA.json")
const fs = require("fs");
const { json } = require("stream/consumers");

const app = express()
const port = 8000;

// middleware

app.use(express.urlencoded({extended: false})); 

app.use((req,res,next) => {
    fs.appendFile('log.txt', `\n ${Date.now()}:${req.ip}:${req.method}:${req.path}`, (err,data) => {
        next()
    })
   
})

//example of hybrid model for mobile users
app.get("/users", (req,res) => {
    const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join(" ")}
    </ul>
    `;
    res.send(html)
})


//Routes

app.get("/api/users", (req,res) => {
    res.setHeader("X-myName","Himujjal Borah") // custom header (always add X to custom header)
    return res.json(users)
});

// app.get("/api/users/:id", (req,res) => {
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id)
//     return res.json(user)
// })

app.post("/api/users", (req,res) => {
    // to do create a new user
    const body = req.body
    users.push({...body, id: users.length + 1})
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err,data) => {

        return res.json({status: "Success", id: users.length})
    })
})

// app.patch("/api/users/id", (req,res) => {
//     // to do edit a user
//     return res.json({status: "Pending"})
// })

// app.delete("/api/users/id", (req,res) => {
//     // to do delete a user
//     return res.json({status: "Pending"})
// })


// since "/api/users/id" is mentioned many times so we can also write as

app
.route("/api/users/id")
.get((req,res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id)
    return res.json(user)
})
.delete((req,res) => {
    // to do delete a user
    return res.json({status: "Pending"})
})

app.patch("/api/users",(req,res) => {
    // 
    return res.json({status: "Pending"})
})






