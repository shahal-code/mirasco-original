import axios from 'axios';

async function testIGRedirect() {
  const url = 'https://www.instagram.com/reels/DA87-4sSx3A/media/?size=l';
  try {
    const response = await axios.get(url, {
      maxRedirects: 5,
      validateStatus: (status) => status < 500
    });
    console.log('Final URL:', response.request.res.responseUrl || response.headers.location);
    console.log('Status:', response.status);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

testIGRedirect();
