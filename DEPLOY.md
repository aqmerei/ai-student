# Публикация AI STUDENT

1. Создай репозиторий на GitHub. Распакуй архив и загрузи содержимое архива в корень репозитория. Папку public загрузи целиком. База и ключи в архив не включены.
2. В Render выбери New → Web Service и подключи репозиторий. Runtime: Node. Build Command: npm install. Start Command: npm start.
3. Добавь переменную HOST со значением 0.0.0.0. PORT и RENDER_EXTERNAL_URL задаёт Render.
4. Если нужно сохранять прогресс между перезапусками, выбери тариф с постоянным диском, подключи его к /var/data и добавь AI_STUDENT_DB=/var/data/ai-student.sqlite.
5. После публикации в Shell сервиса выполни node students.mjs create jury-demo. Передай жюри ссылку из панели Render и отдельно выданный пароль. Проверь вход в чистом окне браузера.
6. Для реального ИИ можно задать OPENAI_API_KEY и OPENAI_MODEL в настройках Render. Без ключа доступен алгоритмический режим.