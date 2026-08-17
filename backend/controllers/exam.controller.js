const Exam = require("../models/Exam");

exports.createExam = async (req,res)=>{
  try{
    const exam = await Exam.create(req.body);

    res.json({
      success:true,
      exam
    });

  }catch(err){
    res.status(500).json({
      success:false,
      message:"Exam creation failed"
    });
  }
};

exports.getAllExams = async (req,res)=>{
  const exams = await Exam.find();

  res.json({
    success:true,
    exams
  });
};