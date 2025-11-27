import express from "express";
import fileControllers from "../controllers/file.controller.js";
import upload from "../config/multer.config.js";
import userControllers from "../controllers/user.controller.js";
import experienceControllers from "../controllers/experience.controller.js";
import educationControllers from "../controllers/education.controller.js";
import advantageControllers from "../controllers/advantage.controller.js";
import portfolioControllers from "../controllers/portfolio.controller.js";
import serviceControllers from "../controllers/service.controller.js";
import testimonialControllers from "../controllers/testimonial.controller.js";
import blogControllers from "../controllers/blog.controller.js";
import commentControllers from "../controllers/comment.controller.js";
import dashboardControllers from "../controllers/dashboard.controller.js";
import { validateUser } from "../middlewares/validation.middlewares.js";
const router = express.Router();

router.post("/register", userControllers.userRegister);
//! User Login
router.post("/login", userControllers.userLogin);

//! Experience
router.post("/create-experience", experienceControllers.createExperience);
router.get("/all-experience", experienceControllers.allExperience);
router.get("/single-experience/:id", experienceControllers.singleExperience);
router.put("/update-experience/:id",experienceControllers.updateExperience);
router.delete("/delete-experience/:id", experienceControllers.deleteExperience);

//! Education
router.post("/create-education",educationControllers.createEducation);
router.get("/all-education", educationControllers.allEducation);
router.get("/single-education/:id", educationControllers.singleEducation);
router.put("/update-education/:id",educationControllers.updateEducation);
router.delete("/delete-education/:id",educationControllers.deleteEducation);

//! Advantage
router.post("/create-advantage",advantageControllers.createAdvantage);
router.get("/all-advantage", advantageControllers.allAdvantage);
router.get("/single-advantage/:id", advantageControllers.singleAdvantage);
router.put("/update-advantage/:id", advantageControllers.updateAdvantage);
router.delete("/delete-advantage/:id",advantageControllers.deleteAdvantage
);

//! Portfolio
router.post("/create-portfolio",upload.single("img"),portfolioControllers.createPortfolio);
router.get("/all-portfolio", portfolioControllers.allPortfolio);
router.get("/single-portfolio/:id", portfolioControllers.singlePortfolio);
router.put("/update-portfolio/:id", portfolioControllers.updatePortfolio);
router.delete("/delete-portfolio/:id", portfolioControllers.deletePortfolio);

//! Service
router.post("/create-service", serviceControllers.createService);
router.get("/all-service", serviceControllers.allService);
router.get("/single-service/:id", serviceControllers.singleService);
router.put("/update-service/:id", serviceControllers.updateService);
router.delete( "/delete-service/:id",serviceControllers.deleteService);

//! Testimonial
router.post("/create-testimonial",testimonialControllers.createTestimonial);
router.get("/all-testimonial", testimonialControllers.allTestimonial);
router.get("/single-testimonial/:id", testimonialControllers.singleTestimonial);
router.put("/update-testimonial/:id",testimonialControllers.updateTestimonial);
router.delete("/delete-testimonial/:id",testimonialControllers.deleteTestimonial);

//! Blog
router.post("/create-blog", blogControllers.createBlog);
router.get("/all-blog/:perPage/:pageNo", blogControllers.allBlog);
router.get("/single-blog/:id", blogControllers.singleBlog);
router.put("/update-blog/:id", blogControllers.updateBlog);
router.delete("/delete-blog/:id", blogControllers.deleteBlog);

//! Comment
router.post("/create-comment", commentControllers.createComment);
router.get("/all-comment", commentControllers.allComment);
router.get("/single-comment/:id", commentControllers.singleComment);
router.put("/update-comment/:id", commentControllers.updateComment);
router.delete("/delete-comment/:id",commentControllers.deleteComment);

router.post("/uploads", upload.single("filename"), fileControllers.fileUpload);
router.get("/dashboard", validateUser, dashboardControllers.dashboard);

export default router;
