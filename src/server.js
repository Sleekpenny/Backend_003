import express from 'express';
import {query,  validationResult, body} from 'express-validator'

const app = express();
app.use(express.json());
app.use(express.urlencoded());

const mockUsers = [
    {id:1, userName: 'Courage', displayName: 'Asemokhe'},
    {id:2, userName: 'Mark', displayName: 'Francis'},
    {id:3, userName: 'Victoria', displayName: 'Kadiri'},
    {id:4, userName: 'Nathaniel', displayName: 'Amos'},
    {id:5, userName: 'Celina', displayName: 'Samara'},
    {id:6, userName: 'Dickson', displayName: 'Bayelsa'},
]

const PORT = 3000;
app.listen(PORT, async () => {
    console.log(`Server running on local host ${PORT}`)
});

const loggedUser = (req, res, next) =>{
    console.log(`${req.method} - ${req.url}`);
    next()
}

app.use(loggedUser); 

// app.get('/user', (req, res) => {
//     res.status(200).json({
//         status: 'success',
//         data: mockUsers
        
//     })
// })

app.patch('/user/:id', (req, res) =>{
    const {params, body } = req;

    const parsedId  =  parseInt(params.id);
    if(isNaN( parsedId )) return res.status(400).send({message: 'Id not identified in DB'});

    const findUserIndex  = mockUsers.findIndex((user) => user.id === parsedId)
    console.log('findIndex', findUserIndex);

    if(findUserIndex === -1) return res.status(404).send({message: 'user not found'});
    const updatedUser = mockUsers[findUserIndex] = { id: parsedId, ...body}
    res.status(200).json({
        status: 'success',
        data: updatedUser
    })
}) 

app.get('/user/:id', (req, res) =>{
   const { id } = req.params;

   const parsedId = parseInt(id);

   const fetchedUser = mockUsers.find((user) => user.id  === parsedId);
   if (!fetchedUser) res.status(404);
   res.status(200).json({
    status:'success',
    data: fetchedUser
   })
}) 

app.get('/user', query('key').isString().isLength({min: 3, max:10}),  (req, res) => { 
    const { key, value } = req.query;
    console.log(`${key} - ${value}`);

    const result = validationResult(req);
    console.log(result);

    if (!key && !value) return res.json({ message: 'Value not passed'});
    const filteredUser = mockUsers.filter((user) => user[key].includes(value));

    res.json({
        message: 'Filtered success',
        data:filteredUser
    })
})
