import express from 'express'

const app = express()
const PORT = 3000

app.use(express.json())

//rotas
//localhost:3000/soma/?num1=10&num2=20
app.get('/soma', (req, res) => {
    const num1 = Number(req.query.num1)
    const num2 = Number(req.query.num2)
    const soma = num1 + num2
    res.json({resultado: soma})

})

app.delete('/divisao', (req, res) => {
    const num1 = Number(req.query.num1)
    const num2 = Number(req.query.num2)
    const divisao = num1 / num2
    res.json({resultado: divisao})

})

app.put('/multiplicacao/:num1/:num2', (req, res) => {
    const num1 = Number(req.params.num1)
    const num2 = Number(req.params.num2)
    const mult = num1 * num2
    res.json({resultado: mult})

})

app.post('/subtracao', (req, res) => {
    const num1 = Number(req.body.num1)
    const num2 = Number(req.body.num2)
    const sub = num1 - num2
    res.json({resultado: sub})

})

app.listen(PORT, () => {
    console.log("Executando na port " + PORT)
})
