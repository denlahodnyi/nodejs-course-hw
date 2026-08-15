Команда створення multi-stage образу API (без БД):

`docker build . -t docker-demo`

Команда запуску контейнера:

`docker run --rm -d -p 3000:8080 --name app docker-demo`

Запит `curl http://0.0.0.0:3000/health` повертає `{"ok":true}`.

---

Команди для compose:

Підняти контейнери:

`docker compose up -d`

Запит `curl http://0.0.0.0:3000/users` повертає записи з БД.

Перевірка на persistence:

1. Додати запи в БД

`docker exec -it nodejs-course-hw-db-1 psql -U admin -d demo_db -c "insert into
users (first_name, last_name, age) values ('John', 'Dow', 29)"`

2. Перевірити запис

`docker exec -it nodejs-course-hw-db-1 psql -U admin -d demo_db -c "select *
from users" | grep Dow`

3. Погастити контейнери та volumes

`docker compose down -v`

4. Підняти знову

`docker compose up -d`

5. Перевірка збереженого запису


`docker exec -it nodejs-course-hw-db-1 psql -U admin -d demo_db -c "select *
from users" | grep Dow`

---

```
IMAGE                         ID             DISK USAGE   CONTENT SIZE   EXTRA
docker-single-stage:latest        f51962ee575a        381MB             0B
docker-multi-stage:latest         88cb02fa50cc        346MB             0B
```

Multi-stage збірка займає 346MB, проти 381MB за один stage. Причина: фінальний
stage копіює обмежену кількість файлів (package.json, pnpm-lock.yaml) та готовий
dist, node_modules не містить devDependencies.
