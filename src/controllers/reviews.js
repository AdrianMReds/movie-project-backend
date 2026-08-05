import db from "../database/tursoClient.js";

const getUserReviews = async (req, res) => {
    try{
        const {id} = req.params;
        const result = await db.execute(`
        SELECT *
        FROM reviews
        WHERE user_id = ?
        `, [id]);

        return res.status(200).json(result.rows);
    } catch(err) {
        return res.status(500).json({error: "Error al obtener las reviews"});
    }
};

const getMovieReviews = async (req, res) => {
    try{
        const {id} = req.params;
        const result = await db.execute(`
        SELECT *
        FROM reviews
        WHERE movie_id = ?
        `, [id]);

        return res.status(200).json(result.rows);
    } catch(err) {
        return res.status(500).json({error: "Error al obtener las películas"});
    }
};

const createReview = async (req, res) => {
    const user_id = req.usuario.id;

    try {
        const { movie_id, rating, comment, spoiler } = req.body;

        if(!movie_id || !rating || !comment || spoiler === undefined){
            return res.status(400).json({error: "Todos los campos son obligatorios"});
        }

        const now = Date.now();

        const result = await db.execute(`
        INSERT INTO reviews (user_id, movie_id, rating, comment, spoiler, created_at, deleted)
        VALUES (?, ?, ?, ?, ?, ?, false)
        `, [user_id, movie_id, rating, comment, spoiler, now]);
        
        return res.status(201).json({ message: "Reseña creada exitosamente" });
    } catch (err) {
        return res.status(500).json({ error: `Error al crear la reseña: ${err.message}`});
    }
};

const deleteReview = async (req,res) => {
    const {id} = req.params;
    const user_id = req.usuario.id;

    try{
        await db.execute({
            sql: "UPDATE reviews SET deleted = true WHERE user_id = ? AND id = ?",
            args: [user_id, id]
        });

        return res.status(200).json("Reseña eliminada exitosamente");
    }catch(e){
        return res.status(500).json("Hubo un error al eliminar la reseña");
    }
};

const updateReview = async (req, res) => {
    const user_id = req.usuario.id;
    const {id} = req.params;

    try{
        const {rating, comment, spoiler} = req.body;

        if(!rating || !comment || spoiler === undefined){
            return res.status(400).json({error: "Todos los campos son obligatorios"});
        }

        await db.execute({
            sql: "UPDATE reviews SET rating = ?, comment = ?, spoiler = ? WHERE user_id = ? AND id = ?",
            args: [rating, comment, spoiler, user_id, id]
        });

        return res.status(200).json("Reseña actualizada exitosamente");
    }catch(e){
        return res.status(500).json("Hubo un error al actualizar la reseña");
    }
};

export {
    getUserReviews,
    getMovieReviews,
    createReview,
    updateReview,
    deleteReview
};
