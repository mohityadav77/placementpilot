import express from "express";
const app = express();
const port = 3000;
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

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});