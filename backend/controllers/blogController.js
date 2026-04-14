const Blog = require('../models/blogModel'); 

exports.getBlogs = async (req, res) => { 
  try { 
    const blogs = await Blog.find().sort({ createdAt: -1 }); 
    res.status(200).json(blogs); 
  } catch (err) { res.status(500).json({ error: err.message }); } 
}; 

exports.createBlog = async (req, res) => { 
  try { 
    const newBlog = await Blog.create(req.body); 
    res.status(201).json(newBlog); 
  } catch (err) { res.status(400).json({ error: err.message }); } 
}; 

exports.deleteBlog = async (req, res) => { 
  try { 
    await Blog.findByIdAndDelete(req.params.id); 
    res.status(200).json({ message: "Deleted successfully" }); 
  } catch (err) { res.status(400).json({ error: err.message }); } 
}; 
