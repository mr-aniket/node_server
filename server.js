require( 'dotenv' ).config({ path:__dirname+'/.env', debug: true, override: true });
// import 'dotenv/config';
const express = require( 'express' );
const connectDB = require( './config/db' );
const vidRoutes = require( './routes/vidRoutes' );

const app = express();

connectDB();

app.use( express.json() );

app.use( '/', vidRoutes );

const PORT = process.env.PORT || 4444;
// const PORT = 4000;
app.listen( PORT, () => {
    console.log( `Server running on port ${PORT}` );
} );