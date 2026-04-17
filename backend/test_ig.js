import axios from 'axios';
import * as cheerio from 'cheerio';

async function testIGFetching() {
  const url = 'https://www.instagram.com/reels/DA87-4sSx3A/';
  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });
    const $ = cheerio.load(data);
    const thumbnail = $('meta[property="og:image"]').attr('content');
    console.log('Thumbnail Found:', thumbnail);
  } catch (error) {
    console.error('Error fetching IG:', error.message);
  }
}

testIGFetching();
