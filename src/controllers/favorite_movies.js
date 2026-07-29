import db from "../database/tursoClient.js";

const get_favorite_movies = async (req, res) => {
    const user_id = req.usuario.id;

    try{
        const result = await db.execute({
            sql: "SELECT * FROM favorite_movies WHERE user_id = ?",
            args: [user_id]
        });

        return res.status(200).json(result.rows);
    }catch(e){
        return res.status(500).json("Hubo un error al obtener las peliculas favoritas");
    }
};

const add_favorite_movie = async (req, res) => {
    const {movie_id} = req.body;
    const user_id = req.usuario.id;

    const now = Date.now();

    try{
        await db.execute({
            sql: 'INSERT INTO favorite_movies (user_id, movie_id, created_at) VALUES (?, ?, ?)',
            args: [user_id, movie_id, now]
        });

        return res.status(201).json("Pelicula agregada a favoritos exitosamente");
    }catch(e){
        return res.status(500).json("Hubo un error al agregar la pelicula favorita");
    }
};

const delete_favorite_movie = async (req,res) => {
    const {id} = req.params;
    const user_id = req.usuario;

    try{
        await db.execute({
            sql: "DELETE FROM favorite_movies WHERE user_id = ? AND movie_id = ?",
            args: [user_id, id]
        });

        return res.status(200).json("Pelicula eliminada de favoritos exitosamente");
    }catch(e){
        return res.status(500).json("Hubo un error al eliminar la pelicula favorita");
    }
};

export {get_favorite_movies, add_favorite_movie, delete_favorite_movie}