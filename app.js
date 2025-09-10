const express = require('express')
const app = express()
const port = 4105

app.use(express.json());

console.log("Hola Node.js");

let jugadores =[
    {id:1, nombre: "Juan", apellido: "Nunes", edad: 25},
    {id:2, nombre: "Andres", apellido: "Diart", edad: 20},
    {id:3, nombre: "Carlos", apellido: "Rodriguez", edad: 19},
    {id:4, nombre: "Diego", apellido: "Cuervo", edad: 28},
    {id:5, nombre: "Jesus", apellido: "Carval", edad: 20},
];

app.get('/', (req, res) => {
    return res.json(jugadores);
});

//  Mini project 
let tasks = [
  {id: 1, titulo: "Cepillarse", completada: false},
  {id: 2, titulo: "Hacer ejercicio", completada: true},
  {id: 3, titulo: "bañarse", completada: false},
  {id: 4, titulo: "Hacer hacer las tareas", completada: true},
  {id: 5, titulo: "ir a la univercidad", completada: false},
];

// GET /tasks → listar tareas
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST /tasks → crear nueva tarea
app.post('/tasks', (req, res) => {
  const { titulo } = req.body;
  const newTask = {
    id: tasks.length + 1, titulo, completada: false
  };

  // Agregar nueva tarea al array
  tasks.push(newTask);
  res.json(newTask);
});

// PUT /tasks/:id → actualizar tarea
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { completada } = req.body;

  // Buscar tarea por id
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) {
    return res.json({ message: "Tarea no encontrada" });
  }
  
  task.completada = completada;

  res.json(task);
});

app.listen(port, () => {
    console.log("Servidor corriendo en el puerto http://localhost: " + port);
});
