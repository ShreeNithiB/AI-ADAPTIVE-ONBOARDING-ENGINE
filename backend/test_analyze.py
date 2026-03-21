import urllib.request
import urllib.parse
import json

boundary = "----WebKitFormBoundary7MA4YWxkTrZu0gW"
body = (
    f"--{boundary}\r\n"
    f'Content-Disposition: form-data; name="resume"; filename="requirements.txt"\r\n'
    f"Content-Type: text/plain\r\n\r\n"
    f"fastapi\r\nuvicorn\r\n\r\n"
    f"--{boundary}\r\n"
    f'Content-Disposition: form-data; name="jd"\r\n\r\n'
    f"Test JD\r\n"
    f"--{boundary}--\r\n"
)

req = urllib.request.Request("http://127.0.0.1:8000/analyze", data=body.encode("utf-8"))
req.add_header("Content-Type", f"multipart/form-data; boundary={boundary}")

try:
    response = urllib.request.urlopen(req)
    print(response.read().decode())
except urllib.error.HTTPError as e:
    print(f"HTTP Error {e.code}: {e.read().decode()}")
except Exception as e:
    print(f"Error: {e}")
