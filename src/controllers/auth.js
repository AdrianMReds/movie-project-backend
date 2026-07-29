import db from "../database/tursoClient.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const login = async (req, res) => {
    const {email, password} = req.body;

    if(!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    
    try{
        let usuarioLoggeado = await db.execute({
            sql: 'SELECT * FROM users WHERE email = ?',
            args: [email]
        });

        usuarioLoggeado = usuarioLoggeado.rows[0];

        if(!usuarioLoggeado){
                return res.status(401).json("Hubo un error, revisa bien tu correo y contraseña");
            }
        
        const passwordComparada = await bcrypt.compare(password, usuarioLoggeado.password_hash);

        if(!passwordComparada){
            return res.status(401).json("Contraseña incorrecta");
        }

        const payload = {
            id: usuarioLoggeado.id,
            email: usuarioLoggeado.email
        };

        const access_token = jwt.sign(payload, process.env.SECRET_KEY, {expiresIn: '1h'});
        console.log(usuarioLoggeado);

        return res.json({
            message: "Login exitoso",
            access_token
        });
    }catch(error){
        return res.status(500).json({ message: "Error al iniciar sesión", error: error.message });
    }
};

const register = async (req, res) => {
    const {email, password} = req.body;

    if(!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    
    try{
        const password_hash = await bcrypt.hash(password, 10);

        //await db.run(`INSERT INTO users(email, password_hash) VALUES(?, ?)`, [email, password_hash]);

        await db.execute({
            sql: 'INSERT INTO users(email, password_hash) VALUES(?, ?)',
            args: [email, password_hash]
        });

        return res.status(201).json({ message: "Usuario registrado exitosamente" }); 

    }catch(error){
        return res.status(500).json({ message: "Error al registrar el usuario", error: error.message });
    }
};

const changePassword = async (req, res) => {
    const {password ,newPassword} = req.body;

    console.log("Changing password...");
    console.log(req.usuario);

    const email = req.usuario.email;

    let usuarioLoggeado = await db.execute({
            sql: 'SELECT * FROM users WHERE email = ?',
            args: [email]
        });

    usuarioLoggeado = usuarioLoggeado.rows[0];

    const password_hash = usuarioLoggeado.password_hash;

    const passwordComparada = await bcrypt.compare(password, password_hash);

    if(!passwordComparada){
        return res.status(500).json({ message: "Contraseña incorrecta", error: error.message });
    }

    if(password === newPassword){
        return res.status(500).json({ message: "No puede ser la misma contraseña", error: error.message });
    }

    const newPassword_hash = await bcrypt.hash(newPassword, 10);

    await db.execute({
        sql: "UPDATE users SET password_hash = ? WHERE email = ?",
        args: [newPassword_hash, email]
    });
    
    return res.status(200).json({ message: "Contraseña cambiada exitosamente" });
};  

export {register, login, changePassword};