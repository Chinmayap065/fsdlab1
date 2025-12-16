const express=require("express");
const app=express();
app.use(express.json());
let teachers=[];
let id=1;
app.post("/teachers",(req,res)=>{
    const {name,department,experience,email}=req.body;
    if(!name||!department||!experience||!email){
        return res.status(400).json({error:"fileds not complete"})
    }
    const teacher={id:id++,name,department,experience,email};
    teachers.push(teacher);
    res.json({message:"Successfully inserted",teacher})
})
app.get("/teachers",(req,res)=>{
    res.json(teachers);
})
app.get("/teachers/:id",(req,res)=>{
    const teacher=teachers.find(t=>t.id==req.params.id);
    if(!teacher){
        return res.status(404).json({error:"Teacher not found"});
    }
    res.json(teacher);
})
app.put("/teachers/:id",(req,res)=>{
    const teacher=teachers.find(t=>t.id==req.params.id);
    if(!teacher){
        return res.status(404).json({error:"Teacher not found"})
    }
    teacher.name=req.body.name||teacher.name;
    teacher.department=req.body.department||teacher.department;
    teacher.experience=req.body.experience||teacher.experience;
    teacher.email=req.body.email||teacher.email;
    res.json({message:"Teacher updated successfully",teacher});
});
app.delete("/teachers/:id",(req,res)=>{
    const index=teachers.findIndex(t=>t.id==req.params.id);
    if(index===-1){
        return res.status(404).json({error:"Teacher not found"})
    }
    teachers.splice(index,1);
    res.json({message:"Successfully deleted"})
})
app.listen(3000,()=>{
    console.log("Server running")
})