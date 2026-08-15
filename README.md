Команда запуску HTTP серверу:
```
node src/server.js
```

Команда генерації сертифікату:
```
openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 \
-subj "/CN=localhost" -addext "subjectAltName=DNS:localhost"
```

Команда запуску HTTPS серверу:
```
node src/https-server.js
```

Результат дебагу:
```
❯ openssl s_client -connect localhost:3443 | grep "Verify"
Connecting to ::1
Can't use SSL_get_servername
depth=0 CN=localhost
verify error:num=18:self-signed certificate
verify return:1
depth=0 CN=localhost
verify return:1
Verify return code: 18 (self-signed certificate)
```

Verify code: 18 – сертифікат самопідписаний, а не виданий авторизованим CA.
