import express from "express";
import cors from "cors";
import db from "./database/tursoClient.js";
import authRouter from "./routers/auth.js";
// import friendRouter from "./routers/user_friendships.js";
import favoriteMoviesRouter from "./routers/favorite_movies.js";
// import watchlistRouter from "./routers/watchlist.js";
// import reviewsRouter from "./routers/reviews.js";


const PORT = 3000

const app = express();

app.use(express.json());

app.use(cors({
    origin: "*"
}));

app.use("/auth", authRouter)
// app.use("/friends", friendRouter);
app.use("/favorites", favoriteMoviesRouter);
// app.use("/watchlist", watchlistRouter);
// app.use("/reviews", reviewsRouter);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});