const getVideoMetaData = require("./ytMetadata");

const test = async () => {
    const videoIds = [ 'dQw4w9WgXcQ', 'invalid_id' ];
    const result = await getVideoMetaData( videoIds );
    console.log( result );
}
test();