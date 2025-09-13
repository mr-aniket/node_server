const API_KEY = process.env.YTDTKEY;

const BASE_URL = 'https://www.googleapis.com/youtube/v3/videos';

const params = {
    part: 'snippet,contentDetails',
    fields: 'items(id,snippet(channelTitle,channelId,title,thumbnails),contentDetails(duration))',
};

const parseDuration = (isoDuration) => {
    const match = isoDuration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    const hours = match[1] ? parseInt(match[1]) : 0;
    const minutes = match[2] ? parseInt(match[2]) : 0;
    const seconds = match[3] ? parseInt(match[3]) : 0;
    return `${hours ? hours + 'h ' : ''}${minutes ? minutes + 'm ' : ''}${seconds ? seconds + 's' : ''}`.trim();
};

const getVideoMetaData = async ( vidIds ) => {
    if ( !API_KEY ) {
        throw new Error( 'API_KEY is not defined. Please check your .env file.' );
    }

    if ( !Array.isArray( vidIds ) || vidIds.length === 0 ) {
        throw new Error( 'vidIds must be a non empty array of video IDs' );
    }
    
    const URL = `${BASE_URL}?part=${params.part}&fields=${params.fields}&id=${vidIds.join(',')}&key=${API_KEY}`;
    console.log('Request URL:', URL);

    try {
        const response = await fetch( URL );

        if ( !response.ok ) {
            console.error( `Error: ${response.status} ${response.statusText}\n\n` );
            return;
        }

        // title, channel name, thumbnails, duration
        const data = await response.json();

        if ( data.items && data.items.length === 0 ) {
            console.warn( `No video data returned for the video ID(s): ${vidIds.join(', ')}` );
            return;
        }
        return data.items.map( ( video ) => ({
            id: video.id,
            title: video.snippet.title,
            channel: video.snippet.channelTitle,
            channelId: video.snippet.channelId,
            thumbnail: video.snippet.thumbnails.medium?.url || video.snippet.thumbnails.default?.url,
            duration: parseDuration( video.contentDetails.duration ),
        }) );
    } catch ( error ) {
        console.error( 'Failed to fetch data:', error.message );
    }
}

module.exports = getVideoMetaData;

const test = async () => {
    const videoIds = ['dQw4w9WgXcQ', 'invalid_id'];
    const result = await getVideoMetaData(videoIds);
    console.log('Result:', result);
};
test();