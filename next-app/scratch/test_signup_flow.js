async function test() {
  const signupPayload = {
    email: 'testbusiness123' + Math.floor(Math.random() * 10000) + '@example.com',
    password: 'Password123!',
    business_name: 'My Custom Gym Name'
  };

  console.log('1. Signing up user:', signupPayload.email);
  const signupRes = await fetch('http://localhost:3000/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(signupPayload)
  });

  console.log('Signup Status:', signupRes.status);
  const signupData = await signupRes.json();
  console.log('Signup Data:', signupData);

  if (signupRes.status !== 200) {
    throw new Error('Signup failed');
  }

  console.log('\n2. Logging in...');
  const loginRes = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: signupPayload.email,
      password: signupPayload.password
    })
  });

  console.log('Login Status:', loginRes.status);
  const loginData = await loginRes.json();
  console.log('Login Data:', loginData);

  const cookies = loginRes.headers.raw ? loginRes.headers.raw()['set-cookie'] || [] : [];
  console.log('Cookies received:', cookies);

  // If node environment does not have raw headers map, parse Set-Cookie manually from headers
  let cookieHeader = '';
  if (cookies.length > 0) {
    cookieHeader = cookies.map(c => c.split(';')[0]).join('; ');
  } else {
    // try standard headers
    const setCookie = loginRes.headers.get('set-cookie');
    if (setCookie) {
      cookieHeader = setCookie.split(',').map(c => c.split(';')[0].trim()).join('; ');
    }
  }
  console.log('Parsed Cookie Header:', cookieHeader);

  console.log('\n3. Fetching user profile...');
  const userRes = await fetch('http://localhost:3000/api/user', {
    headers: {
      'Cookie': cookieHeader
    }
  });

  console.log('User Profile Status:', userRes.status);
  const userData = await userRes.json();
  console.log('User Profile Data:', userData);
}

test().catch(console.error);
