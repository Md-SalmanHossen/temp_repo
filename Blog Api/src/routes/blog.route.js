import express  from 'express';
import { 
    createPost, 
    getPosts, 
    getPostById, 
    updatePost, 
    deletePost 
} from '../controllers/blog.controller.js';

const router =express.Router();

// Routes for /api/posts
router.get('/',getPosts)     
router.post('/',createPost); 

// Routes for /api/posts/:id
router.get('/:id',getPostById)   
router.put('/:id',updatePost)    
router.delete('/:id',deletePost); 


export default router;