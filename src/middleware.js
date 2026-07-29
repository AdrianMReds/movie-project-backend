import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();


const verificarToken = (req, res, next) => {
    const authorizationToken = req.headers['authorization'];
    if(!authorizationToken){
        return res.status(401).json("No se identificó una cuenta");
    }
        
    try{
        const token = authorizationToken.split(' ')[1];

        const usuarioJwt = jwt.verify(token, process.env.SECRET_KEY);

        req.usuario = usuarioJwt;

        next();
    }catch(error){
        return res.status(401).json("Hubo un error en middleware, intentalo de nuevo");
    }
};

export {verificarToken}