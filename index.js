import express from 'express'
const app = express()

app.use(express.json())

let notas =[]
let id = 1

app.post('/notas', (req, res) => {
    const { titulo, descripcion, estado } = req.body
    const nueva_nota={
    id: id++,
    titulo,
    descripcion,
    estado
    }
    notas.push(nueva_nota)
    res.json({sg: "nota creada",nota: nueva_nota})
})

app.get('/notas', (req, res) => {
    res.json(notas)
})

app.get('/notas/completada', (req, res) => {
    const Resultado = notas.filter(nota => nota.estado ==="completada")
    res.json(Resultado)
})

app.get('/notas/pendiente', (req, res) => {
    const Resultado = notas.filter(nota => nota.estado ==="pendiente")
    res.json(Resultado)
})

app.get('/notas/encurso', (req, res) => {
    const Resultado = notas.filter(nota => nota.estado ==="encurso")
    res.json(Resultado)
})

app.put('/notas/:id', (req, res) => {
    const { id } = req.params
    const { titulo, descripcion, estado } = req.body
    const nota = notas.find(nota => nota.id === parseInt(id))

nota.titulo = titulo || nota.titulo
nota.descripcion = descripcion || nota.descripcion
nota.estado = estado || nota.estado
    res.json({msg: "nota actualizada", nota})
})
    
app.delete('/notas/:id', (req, res) => {
    const { id } = req.params
    notas = notas.filter(nota => nota.id !== parseInt(id))
    res.json({msg: "nota eliminada"})
})

app.listen(3000, () => {
    console.log('Servidor iniciado http://localhost:3000')})





