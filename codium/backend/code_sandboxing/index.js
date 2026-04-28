import express from 'express'
import codeRoutes from "../code_sandboxing/Routes/codeRoutes.js"


const PORT = 3000;
const app = express();

app.get("/", (req, res)=> {
    try {
      console.log("hi");
      return res.json({"message": "hi"})
    } catch (error) {
        console.log(error)
    }
})

app.get("/code", codeRoutes);

app.listen(PORT, ()=> {
    console.log(`PORT IS LISTENING AT PORT: ${PORT}`)
})