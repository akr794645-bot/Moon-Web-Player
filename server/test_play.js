const play = require('play-dl');

async function test() {
    try {
        const query = 'Mann Mera Gajendra Verma';
        console.log('Searching for:', query);
        const searchResults = await play.search(query, {
            limit: 1,
            source: { youtube: "video" }
        });
        console.log('Search Results:', JSON.stringify(searchResults, null, 2));
        console.log('First result URL:', searchResults[0].url);

        const streamInfo = await play.stream(searchResults[0].url);
        console.log('Stream info:', streamInfo);
    } catch (e) {
        console.error('Error:', e);
    }
}
test();
