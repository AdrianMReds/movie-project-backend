import {Router} from "express";
import { getMovieReviews, getUserReviews, createReview, deleteReview, updateReview } from "../controllers/reviews.js";
import { verificarToken } from "../middleware.js";

const router = Router();

// Reviews de un user
router.get("/user/:id", getUserReviews);

// Reviews de una película
router.get("/movie/:id", getMovieReviews);

// Agregar una review
router.post("/", verificarToken, createReview);

// Editar una review
router.put("/:id", verificarToken, updateReview);

// Eliminar una review
router.put("/delete/:id", verificarToken, deleteReview);

export default router;