# Backend-თან დაკავშირება

ფრონტი (ეს პროექტი) მუშაობს **turist_backend** API-თან.

## გაშვება

1. **Backend** (API):
   ```bash
   cd /home/zuka/Documents/turist_backend
   npm start
   ```
   სერვერი იმუშავებს: `http://localhost:3000`

2. **Frontend** (ეს საიტი):
   - გახსენით პროექტი (მაგ. Live Server-ით `index.html` ან `http://127.0.0.1:5500/index.html`).

3. **API მისამართის შეცვლა**  
   თუ backend სხვა პორტზე ან სხვა მისამართზე გაშვებული გაქვთ, შეცვალეთ ფაილში `config.js`:
   ```js
   window.BACKEND_URL = 'http://localhost:3000';  // ან თქვენი URL
   ```

## რა იყენებს Backend-ს

| გვერდი / ფუნქცია | ენდპოინტი |
|-------------------|------------|
| რეგისტრაცია      | `POST /register` |
| ავტორიზაცია (ლოგინი) | `POST /login` |
| ჯავშნის გაგზავნა | `POST /send-reservation` |

Backend უნდა იყოს გაშვებული, რათა რეგისტრაცია, ლოგინი და ჯავშნის ღილაკი იმუშაოს.
