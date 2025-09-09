const express = require("express")
const app = express()
const PORT = 8081

app.use(express.json())

app.post("/login", (req, res) => {
    try {
        const { usuario, senha } = req.body

        const usuarioCerto = "vitor"
        const senhaCerta = "1234"

        let resposta = {}
        if (usuario === usuarioCerto && senha === senhaCerta) {
            resposta = { message: "Login feito com sucesso!" }
        } else {
            resposta = { errorMessage: "Usuário ou senha incorretos", usuario }
        }

        res.json(resposta)
    } catch (error) {
        res.status(500).json({ errorMessage: error })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})

