const express =require('express');
const app = express();
const PORT =8080;

const path = require('path');
app.use('static', express.static(path.join(__dirname,'public')))
app.use(express.json());

//this is the array that holds all our todos
let todos = [
    {id: 1, task: 'Go to the market'},
    {id: 1, task: 'Make break fast'}
];

//This is the default route that renders the html file on the frontend
app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
});

//this route sends the data inside the todos array if there is any
app.get('/todos', (req, res) =>{
    res.json(todos);
});

//this route handles the incoming post req that is sent through the body
app.post('/create-todo', (req, res) =>{
    //console.log(req.body);
    //console.log(req.body.task);

    let todoId = todos.length

    const newTodo ={
        id: todoId++,
        task: req.body.task
    }

    todos.push(newTodo);

    res.status(201).json(newTodo);
    
});

//this route handler handles any delete req from the client, it requires the id of the particular item you want to 
//delete as each id is unique to each item in the todos array
app.delete('/delete/:id', (req, res) => {
    const deleteItem = Number(req.params.id)
    //console.log(deleteItem)

    todos = todos.filter(to => to.id !== deleteItem) 
    res.status(201).json({
        ok: true,
        message: 'Deleted successfully'
    })
})

//This is the entrance or the door into the server, think of port as the door or access to the server
//the server is listening or waiting for your request through this route
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
})