const mongoose = require( 'mongoose' );

const vidSchema = new mongoose.Schema({
    vidId: String,
},
{
    collection: 'learnoverse'
});

const Vid = mongoose.model( 'vid', vidSchema );

module.exports = Vid;