const mongoose = require( 'mongoose' );

const connectDB = async () => {
    try {
        await mongoose.connect( process.env.MONGO_URI );
        // await mongoose.connect("mongodb+srv://mr-aniket:learNOVerse@cluster0.eh5nc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
        console.log( 'MongoDB Connected' );
    } catch ( err ) {
        console.error( 'MongoDB connection error:', err );
        process.exit( 1 );
    }
};

module.exports = connectDB;