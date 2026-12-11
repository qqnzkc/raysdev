# RAYSDEV — развертывание на Ubuntu 24.04 (пошагово)

Домен: `raysvpn.cfd`. Проект: Next.js 14 (Node.js 18.17+).
Следуйте шагам строго по порядку.

---

## ШАГ 0. Что и куда вписать (ДО сборки проекта!)

Всего есть **2 места**, которые нужно заполнить. Больше нигде данные не разбросаны.

### 1) Файл `.env.local` — контакты и ключи (в папке проекта)

Скопируйте шаблон и заполните:

```bash
cd raysdev
cp .env.example .env.local
nano .env.local
```

| Строка | Что вписать | Где взять |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL=` | `https://raysvpn.cfd` | уже готово |
| `TELEGRAM_BOT_TOKEN=` | токен бота (секретный!) | @BotFather → `/newbot` |
| `TELEGRAM_CHAT_ID=` | ID чата, куда приходят заявки | см. «Как узнать chat_id» ниже |
| `TELEGRAM_DRY_RUN=` | **`false`** (или удалите строку!) | иначе заявки НЕ будут уходить в Telegram |
| `NEXT_PUBLIC_METRIKA_ID=` | ID счётчика Метрики (или пусто) | metrika.yandex.ru → «Создать счётчик» |
| `NEXT_PUBLIC_TELEGRAM_CONTACT=` | `https://t.me/ВАШ_ЮЗЕРНЕЙМ` | ваш личный Telegram |
| `NEXT_PUBLIC_CONTACT_EMAIL=` | ваша почта для клиентов | напр. `hello@raysvpn.cfd` |
| `NEXT_PUBLIC_CONTACT_PHONE=` | телефон (можно пусто) | |

> ⚠️ `TELEGRAM_BOT_TOKEN` — секрет! Никогда не начинается с `NEXT_PUBLIC_`.
> ⚠️ Переменные `NEXT_PUBLIC_*` «запекаются» в сборку: меняете их → снова `npm run build`.

### 2) Файл `src/lib/site.ts` — юридические данные (раздел `LEGAL`)

```bash
nano src/lib/site.ts
```

Найдите внизу блок:

```ts
export const LEGAL = {
  operatorName: '[ФИО / наименование оператора персональных данных]',
  operatorAddress: '[адрес оператора]',
  inn: '[ИНН]',
  email: '[e-mail оператора для обращений по персональным данным]',
} as const;
```

Впишите вместо `[...]` реальные данные (ИП / самозанятый / ООО):

```ts
export const LEGAL = {
  operatorName: 'Иванов Иван Иванович (ИП)',
  operatorAddress: '625000, г. Тюмень, ул. Примерная, д. 1, кв. 1',
  inn: '770123456789',
  email: 'privacy@raysvpn.cfd',
} as const;
```

Эти данные автоматически появятся на странице «Политика конфиденциальности»
и в подвале сайта. **Ничего выдумывать не нужно** — если данных пока нет,
оставьте как есть до их появления.

### Как получить TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID

1. Откройте [@BotFather](https://t.me/BotFather) → команда `/newbot` → придумайте имя.
   Скопируйте **токен** (вида `7123456789:AAH...`).
2. Создайте группу (или канал) для заявок, добавьте туда своего бота.
3. Напишите в эту группу любое сообщение.
4. В браузере откройте:
   `https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates`
5. В ответе найдите `"chat":{"id":-1001234567890` — это и есть `TELEGRAM_CHAT_ID`.

---

## ШАГ 1. Подготовка домена

У регистратора домена `raysvpn.cfd` добавьте DNS-запись:

| Тип | Имя | Значение |
|---|---|---|
| A | @ | IP вашего сервера |
| A | www | IP вашего сервера |

Распространение занимает от 5 минут до нескольких часов.

---

## ШАГ 2. Первичная настройка сервера (Ubuntu 24.04)

Подключаемся:

```bash
ssh root@ВАШ_IP_СЕРВЕРА
```

### 2.1. Пользователь и безопасность

```bash
# создаём пользователя (замените «deploy» на своё имя)
adduser deploy
usermod -aG sudo deploy

# ключи SSH (на ВАШЕМ компьютере; если ключа нет — ssh-keygen -t ed25519)
ssh-copy-id deploy@ВАШ_IP_СЕРВЕРА

# теперь заходим под новым пользователем
ssh deploy@ВАШ_IP_СЕРВЕРА
```

Запретим вход по паролю для root (опционально, но рекомендуется):

```bash
sudo nano /etc/ssh/sshd_config
# найдите и поставьте: PasswordAuthentication no
sudo systemctl restart ssh
```

### 2.2. Фаервол

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y ufw fail2ban
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status
```

### 2.3. Node.js 20 LTS

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v    # должно быть v20.x
npm -v
```

### 2.4. Git и Nginx

```bash
sudo apt install -y git nginx
```

---

## ШАГ 3. Загрузка проекта на сервер

Вариант А — через Git (если код в репозитории):

```bash
cd /var/www
sudo mkdir -p raysdev && sudo chown $USER:$USER raysdev
git clone <ВАШ_РЕПОЗИТОРИЙ> raysdev
cd raysdev
```

Вариант Б — копирование с компьютера (проект в папке `raysdev`):

```bash
# на ВАШЕМ компьютере (не на сервере!):
scp -r raysdev deploy@ВАШ_IP_СЕРВЕРА:/var/www/
# затем на сервере:
ssh deploy@ВАШ_IP_СЕРВЕРА
cd /var/www/raysdev
```

---

## ШАГ 4. Установка зависимостей и сборка

```bash
cd /var/www/raysdev

# файл с переменными (см. ШАГ 0) — создайте и заполните ПЕРЕД сборкой!
cp .env.example .env.local
nano .env.local

# зависимости
npm install

# продакшен-сборка (переменные NEXT_PUBLIC_* попадут в сборку)
npm run build
```

Проверка локально на сервере:

```bash
npm start
# в другом терминале: curl -I http://localhost:3000  → должно быть 200
# остановить: Ctrl+C
```

---

## ШАГ 5. Автозапуск через systemd

```bash
sudo nano /etc/systemd/system/raysdev.service
```

Вставьте (путь `/var/www/raysdev` — если проект лежит в другом месте, поправьте):

```ini
[Unit]
Description=RAYSDEV website
After=network.target

[Service]
User=deploy
WorkingDirectory=/var/www/raysdev
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=5
Environment=NODE_ENV=production
EnvironmentFile=/var/www/raysdev/.env.local

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now raysdev
sudo systemctl status raysdev    # active (running) — ок
```

---

## ШАГ 6. Nginx — обратный прокси

```bash
sudo nano /etc/nginx/sites-available/raysdev
```

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name raysvpn.cfd www.raysvpn.cfd;

    client_max_body_size 10m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/raysdev /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## ШАГ 7. HTTPS (Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d raysvpn.cfd -d www.raysvpn.cfd
# следуйте вопросам, выберите «Redirect»
sudo systemctl status certbot.timer   # автопродление активно
```

---

## ШАГ 8. Проверка

1. `https://raysvpn.cfd` открывается с замочком ✓
2. `https://raysvpn.cfd/sitemap.xml` и `/robots.txt` отвечают ✓
3. Отправьте тестовую заявку с формы — сообщение должно прийти в Telegram ✓
4. Несуществующая страница показывает 404 ✓

---

## Обновление проекта (после правок)

```bash
cd /var/www/raysdev
git pull                # или скопируйте файлы заново
npm install
npm run build
sudo systemctl restart raysdev
```

## Частые проблемы

| Проблема | Решение |
|---|---|
| Форма отвечает «Форма временно не принимает заявки» | Не заполнены `TELEGRAM_BOT_TOKEN`/`TELEGRAM_CHAT_ID` или не пересобран проект |
| Заявка «успешна», но в Telegram ничего нет | В `.env.local` остался `TELEGRAM_DRY_RUN=true` — поставьте `false` и пересоберите |
| Порт 3000 занят | `sudo lsof -i :3000` — остановите лишний процесс |
| Nginx 502 | `sudo systemctl status raysdev` — сервис упал, смотрите логи: `journalctl -u raysdev -n 50` |
