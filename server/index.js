import express from "express";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import cors from "cors";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;


// middlewares
app.use(cookieParser());
app.use(express.json()); 

app.use(cors({
  origin: 'http://localhost:5173',  // Puerto de tu React app (ajusta si es diferente)
  credentials: true,  // ← Clave: Permite enviar cookies en requests
}));

// credenciales desde .env
const ADMIN_USER = process.env.ADMIN_USER;
const ADMIN_HASH = process.env.ADMIN_HASH;
const JWT_SECRET = process.env.JWT_SECRET;

   // Middleware para verificar JWT en rutas protegidas
       const authenticateToken = (req, res, next) => {
         const authHeader = req.headers['authorization'];
         const token = authHeader && authHeader.split(' ')[1];  // Bearer TOKEN
         if (!token) {
           return res.status(401).json({ message: "Token requerido" });
         }
         jwt.verify(token, JWT_SECRET, (err, user) => {
           if (err) {
             return res.status(403).json({ message: "Token inválido o expirado" });
           }
           req.user = user;  // Agrega el payload del JWT al req
           next();
         });
       };

       // Rate limiter: 5 intentos por 15 minutos
       const loginLimiter = rateLimit({
       windowMs: 15 * 60 * 1000,  // 15 minutos
       max: 5,                    // Máx 5 requests por IP
       message: { message: "Demasiados intentos. Intenta en 15 min." },
       standardHeaders: true,     // Headers de rate limit
       legacyHeaders: false,
     });

      // Ruta de login (pasandole loginLimiter como parametro)
       app.post("/api/login",loginLimiter, async (req, res) => {
         const { username, password } = req.body;
         if (username !== ADMIN_USER) {
           return res.status(401).json({ message: "Usuario inválido" });
         }
         const isMatch = await bcrypt.compare(password, ADMIN_HASH);
         if (!isMatch) {
           return res.status(401).json({ message: "Contraseña incorrecta" });
         }


         // Generar JWT real con expiración (1 hora) y payload
         const token = jwt.sign(
           { username: ADMIN_USER },  // Payload (datos en el token)
           JWT_SECRET,                // Secreto
           { expiresIn: '1h' }        // Expiración
         );
         return res.json({ token, message: "Login exitoso" });
       });

       // Ejemplo de ruta protegida (agrega más como /api/admin/dashboard)
       app.get("/api/protected", authenticateToken, (req, res) => {
         res.json({ message: "Acceso concedido", user: req.user.username });
       });
       // Ruta de prueba
       app.get("/", (req, res) => {
         res.send("Servidor funcionando 🚀");
       });
       app.listen(PORT, () => {
         console.log(`✅ Backend corriendo en http://localhost:${PORT}`);
       });

       // ruta para verificar token
      app.get("/api/verify-token", authenticateToken, (req, res) => {
        res.json({ message: "Token válido", user: req.user });  // Retorna true implícitamente
      });
      
        