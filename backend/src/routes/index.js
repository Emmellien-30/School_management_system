const express = require('express');
const db = require('../config/db');

const router = express.Router();


router.get('/students', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students;');

        if (rows.length === 0) {
            return res.status(404).json({ message: "Students not found" });
        }

        res.status(200).json(rows);

    } catch (err) {
        console.error("DB Error:", err);
      return  res.status(500).json({ message: "Internal server error" });
    }
});
const isAdmin = (req, res, next) => {
    const user = req.user; // from token/session

    if (!user || user.role !== "admin") {
        return res.status(403).json({ message: "Access denied" });
    }

    next();
};


router.get('/users', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM users;');

        if (rows.length === 0) {
            return res.status(404).json({ message: "users not found" });
        }

        res.status(200).json(rows);

    } catch (err) {
        console.error("DB Error:", err);
      return  res.status(500).json({ message: "Internal server error" });
    }
});



router.get('/students/:id', async (req,res) => {
    try {
      const [rows] = await db.query('SELECT * from students where student_id = ? ' , [req.params.id]);
      if(rows.length === 0){
       return res.status(404).json({message : 'Student no found by id'});
      }
      res.status(200).json(rows[0]);
    } catch (error) {
         console.error("DB Error:", err);
        res.status(500).json({ message: "Internal server error" }); 
    }
});

router.post('/addteacher', async (req,res) =>{
    const { staff_number, first_name, last_name,subject_specification } = req.body ;
    if(!staff_number || !first_name || !last_name || !subject_specification){
        res.status(404).json({ message : "all field are required"});
    }
    try {
        const [result] = await db.query('INSERT INTO teachers( staff_number, first_name, last_name,subject_specification) values(?,?,?,?)',
            [ staff_number, first_name, last_name,subject_specification]);
            res.status(200).json({message: 'teacher inserted'});
    } catch (err) {
        console.error('error found', err);
        res.status(500).json({ message : "Internal server Error"});
    }
    
});

router.post('/students', async (req,res)=>{
    const { admission_number, first_name, last_name, class: c, age, gender } = req.body;
    if(!admission_number || !first_name || !last_name || !c || !age || !gender){
       return res.status(404).json({ message: "All fields are required"});
    }
    try{
        const [result]= await db.query('insert into students (admission_number,first_name,last_name,class, age,gender) values(?,?,?,?,?,?);', 
            [admission_number, first_name, last_name, c, age, gender]
        );
        res.status(200).json({message : 'student inserted'})
    } catch (err){
    console.error("DB Error:", err);
    res.status(500).json({ message: "internal server error"});
    }
});

router.put('/students/:id', async (req,res)=>{
    const student_id = req.params.id ;
    const { admission_number, first_name, last_name, class: c, age, gender } = req.body;
    try {
        const sql = 'UPDATE students set admission_number = ?, first_name = ?, last_name = ?, class = ?, age = ?, gender = ? WHERE student_id = ?';
        const [result]= await db.query(sql,[admission_number, first_name, last_name, c, age, gender,student_id]
            );
            if(result.affectedRows === 0){
            return res.status(404).json({message: 'not found'});
        }
        
        res.status(200).json({message : 'student updated'});
    } catch (err){
    console.error("DB Error:", err);
    res.status(500).json({ message: "internal syyerver error"});
        
    } 
});

router.delete('/students/:id' , async (req,res) =>{
    const id = req.params.id;
    try {
        const sql = 'delete from students where student_id = ?';
        const [result] = await db.query(sql,[id]);
        res.status(200).json({ message : 'Students deleted sucessfull'});
    } catch (err) {
        console.error('Error ', err);
        res.status(500).json({ message : 'internal error'});
    }
});


module.exports = router;