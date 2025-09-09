const express = require("express")
const app = express()
const PORT = 8081

app.use(express.json())

app.post("/soma", (req, res) => {
    try {
        const { soma: {n1, n2, n3} } = req.body
        const resultado = n1 + n2 + n3
        res.status(201).json({ message: `O resultado da soma e: ${resultado}`})
    } catch (error) {
        res.status(500).json({ errorMessage: error })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})