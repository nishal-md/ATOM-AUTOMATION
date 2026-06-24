import urllib.request
import json

# Test signup
signup_data = json.dumps({
    "email": "atomtest999@example.com",
    "password": "Password123!",
    "business_name": "Test Gym"
}).encode()

req = urllib.request.Request(
    "http://localhost:3000/api/auth/signup",
    data=signup_data,
    headers={"Content-Type": "application/json"},
    method="POST"
)
try:
    with urllib.request.urlopen(req) as resp:
        print("SIGNUP STATUS:", resp.status)
        print("SIGNUP RESPONSE:", resp.read().decode())
except Exception as e:
    print("SIGNUP ERROR:", e)
    try:
        print("SIGNUP BODY:", e.read().decode())
    except:
        pass

# Test login with potentially existing user
login_data = json.dumps({
    "email": "atomtest999@example.com",
    "password": "Password123!"
}).encode()

req2 = urllib.request.Request(
    "http://localhost:3000/api/auth/login",
    data=login_data,
    headers={"Content-Type": "application/json"},
    method="POST"
)
try:
    with urllib.request.urlopen(req2) as resp:
        print("LOGIN STATUS:", resp.status)
        print("LOGIN RESPONSE:", resp.read().decode())
except Exception as e:
    print("LOGIN ERROR:", e)
    try:
        print("LOGIN BODY:", e.read().decode())
    except:
        pass
