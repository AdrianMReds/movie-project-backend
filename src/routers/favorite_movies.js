import {Router} from "express";
import {get_favorite_movies, add_favorite_movie, delete_favorite_movie} from "../controllers/favorite_movies.js";
import { verificarToken } from "../middleware.js";

const router = Router();

// //Todas las películas favoritas del usuario
router.get("/", verificarToken, get_favorite_movies);

//Añadir película favorita
router.post("/", verificarToken, add_favorite_movie);

// //Eliminar película favorita
router.delete("/:id", verificarToken, delete_favorite_movie);

export default router;