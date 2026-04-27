import axios from 'axios';

const test = async () => {
  try {
    console.log("Logging in...");
    const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@mirasco.com',
      password: 'admin'
    });
    const token = loginRes.data.token;
    console.log("Login success! Token received.");

    console.log("Attempting to update content...");
    const updateRes = await axios.post('http://localhost:5000/api/content', {
      key: 'test_key',
      value: 'test_value',
      section: 'stages'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log("Update success!", updateRes.data);
  } catch (err) {
    console.error("Test failed:", err.response?.data || err.message);
  }
};

test();
