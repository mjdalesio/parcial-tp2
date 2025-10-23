import express from "express"
import usersRoute from "./src/routes/users.route.js"

const app = express()
const PORT = 8080

//Middleware
app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use("/api", usersRoute)

app.listen(PORT, () => console.log("Server running..."))