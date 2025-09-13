const express = require( 'express' );
const Vid = require( '../models/Vid' );
const getVideoMetaData = require( '../services/ytMetadata' );

const router = express.Router();

router.get( '/', async ( req, res ) => {
    try {
        // fetch vid ids from mongodb
        const vids = await Vid.find();

        // filter vid ids in [ '', '' ] (array) format
        const vidIds = vids.map( item => item.vidId );
        
        // pass this array to ytmetadata fetch function and return the data obtained finally
        console.log( vidIds );
        const result = await getVideoMetaData( vidIds );
        console.log(result);
        res.json( result );
    } catch ( err ) {
        res.status( 500 ).json( { message: 'Server Error', error, err } );
    }
} );

module.exports = router;