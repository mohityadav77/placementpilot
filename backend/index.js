import express from "express";
const app = express();
const port = 3000;
app.use(express.json());
const problems=[
    {
        id:1,
        title:"Two Sum",
        topic:"Array"
    },
    {
        id:2,
        title:"Three Sum",
        topic:"Array"   
    },
    {
        id:3,
        title:"Four Sum",
        topic:"Array"   
    }
];
app.get('/problems', (req, res) => {
    res.json(problems);
});
app.post('/problems', (req, res) => {
    const{title,topic} = req.body?? {};
    if(!title || !topic){
        return res.status(400).json({error:"Title and topic are required"});
    }
    const newProblem = {
        id: problems.length + 1,
        title,
        topic
    };
    problems.push(newProblem);
    res.status(201).json(newProblem);
    
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});