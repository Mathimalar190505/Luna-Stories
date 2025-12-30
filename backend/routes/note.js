import express from 'express';
import Note from '../models/Note.js';
import middleware from '../middleware/middleware.js';
import mongoose from 'mongoose';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';


const router = express.Router();
router.post('/add',middleware,async (req,res)=>{
  try{
          const {title,date,note,mood}=req.body;
      
   
          const newNote = new Note({
            title,
            date,
            note,
            mood: mood || "",
            isFavourite: false,
            userId:req.user.id
          })
          await newNote.save();
          return res.status(201).json({success:true,message:"Note added successfully",newNote});

      }
      catch(err){
          console.log(err)
          return res.status(500).json({message:"Server Error"});
  
      }

})

router.get("/", middleware, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id }).sort({ date: -1 });
    return res.status(200).json({ success: true, notes });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server Error" });
  }
});


router.put("/:id",middleware,async(req,res)=>{
  try{
    const {title,date,note,mood} = req.body;
    const updatedNote = await Note.findOneAndUpdate(
      {_id: req.params.id,userId : req.user.id},
      {title,date,note,mood},
      {new:true}
    );
    if(!updatedNote){
      return res.status(404).json({success:false,message:"Note not found or unauthorized"});
    }
    return res.status(200).json({success:true,message:"Note updated successfully",updatedNote});
      }
      catch(err){
        return res.status(500).json({success:false,message:"Server Error- update failed"});
      }
  }
)

router.put("/favourite/:id", middleware, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!note) {
      return res.status(404).json({ success: false });
    }

    note.isFavourite = !note.isFavourite;
    await note.save();

    return res.status(200).json({
      success: true,
      updatedNote: note
    });
  } catch (err) {
    return res.status(500).json({ success: false });
  }
});


router.delete("/:id",middleware,async(req,res)=>{
  try{
    const deletedNote = await Note.findOneAndDelete({
    _id: req.params.id,
    userId : req.user.id
  })
  if(!deletedNote){
    return res.status(404).json({success:false,message:"Note not found or unauthorized"});
  }
  return res.status(200).json({success:true,message:"Note deleted successfully"});
}
catch(err){
  return res.status(500).json({success:false,message:"Server Error- delete failed"});
}
});


export default router;