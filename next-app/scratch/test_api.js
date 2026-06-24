// Use global native fetch

async function test() {
  const credentials = {
    email: 'mannurudevinishal@gmail.com',
    password: 'ATOM automation.26'
  };

  console.log('1. Attempting login to /api/auth/login...');
  const loginRes = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });

  console.log('Login Response Status:', loginRes.status);
  const loginData = await loginRes.json();
  console.log('Login Response Data:', loginData);

  // Extract cookies from Set-Cookie headers
  const cookies = loginRes.headers.raw()['set-cookie'] || [];
  console.log('Cookies received:', cookies);

  const cookieHeader = cookies.map(c => c.split(';')[0]).join('; ');

  console.log('2. Fetching /api/user with session cookies...');
  const userRes = await fetch('http://localhost:3000/api/user', {
    headers: {
      'Cookie': cookieHeader
    }
  });

  console.log('User Response Status:', userRes.status);
  const userData = await userRes.json();
  console.log('User Response Data:', userData);
}

test().catch(console.error);
