# Base React Native Template

## Giới thiệu

Template dự án React Native trên **Expo SDK 54** với **React Navigation v7** (native-stack). Hỗ trợ iOS, Android và Web.

API layer dùng **Frappe REST API** (`frappe.call`) thay vì Axios — hỗ trợ multi-site, auth bằng session ID (SID).

---

## Cấu trúc thư mục

```
src/
├── assets/                 # Hình ảnh tĩnh
│
├── components/            # Component dùng chung
│   ├── ui/                # UI components (shadcn-style)
│   │   ├── accordion/  ·  button/  ·  card/  ·  dialog/
│   │   ├── dropdown-menu/  form/  ·  input/  ·  label/
│   │   ├── navigation-menu/  resizable/  ·  select/
│   │   ├── tabs/  ·  toast/  ·  tooltip/
│   └── Loading.tsx
│
├── config/
│   ├── net.config.ts      # siteUrl, storage keys, getter/setter
│   ├── permission.ts
│   ├── setting.config.ts
│   └── settings.ts
│
├── features/              # Feature-sliced modules
│   ├── Auth/pages/Login.tsx
│   ├── Home/pages/Home.tsx
│   └── InappropriatePath/pages/NotFound.tsx
│
├── hooks/
│   ├── useClickOutside.ts
│   ├── useDebounce.ts
│   ├── useInfiniteScroll.ts
│   └── useLoading.ts
│
├── layouts/
│   ├── Default.tsx
│   └── OnlyView.tsx
│
├── routes/
│   ├── index.ts           # navigationService (navigate/replace/goBack)
│   └── RootNavigator.tsx  # Stack + RootStackParamList
│
├── services/
│   ├── frappe.ts          # Frappe API client (frappe.call)
│   └── userService.ts    # Auth API
│
├── stores/
│   └── user.ts           # Zustand auth store (sid, username, login/logout)
│
└── utils/
    ├── auth.ts
    ├── changeLanguage.ts
    ├── get-page-title.ts
    ├── handleRouter.ts
    ├── helper.ts
    ├── performance.ts
    ├── storage.ts
    └── validate.ts

assets/                   # icon, splash, favicon
index.js                  # Entry point
app.json                  # Expo config (FRAPPE_SITE_URL trong extra)
.env.example              # Mẫu biến môi trường
```

---

## Công nghệ

| Công nghệ | Mô tả |
|---|---|
| Expo SDK 54 | Nền tảng phát triển |
| React Navigation 7 | Routing |
| React Native 0.81 | Core |
| TypeScript ~5.9 (strict) | Ngôn ngữ |
| Zustand 5 | State management |
| Frappe REST API | API layer (thay Axios) |
| AsyncStorage | Lưu SID + site URL |

---

## Frappe API (`frappe.call`)

### Cách hoạt động

Frappe dùng session-based auth (SID). Sau khi login thành công, SID được lưu vào AsyncStorage và tự động gắn vào header mọi request.

### API methods

```ts
import { frappe } from '@/services/frappe';

// ── Login ──
const { sid } = await frappe.login({
  usr: 'admin',
  pwd: 'password',
  siteUrl: 'https://your-site.erpnext.com',
});

// ── Gọi method tùy ý (POST) ──
const data = await frappe.call('frappe.client.get', {
  doctype: 'User',
  name: 'admin',
  fields: ['name', 'email', 'full_name'],
});

// ── GET request ──
const list = await frappe.get('frappe.client.get_list', {
  doctype: 'ToDo',
  filters: { status: 'Open' },
  fields: ['name', 'description'],
});
```

### Cấu hình site URL

**Cách 1 – app.json** (mặc định, dùng cho dev local):
```json
{
  "expo": {
    "extra": {
      "frappeSiteUrl": "https://your-site.erpnext.com"
    }
  }
}
```

**Cách 2 – .env** (khuyên dùng cho staging/prod):
```env
EXPO_PUBLIC_FRAPPE_SITE_URL=https://your-site.erpnext.com
```

**Cách 3 – Runtime** (user nhập trên app):
```ts
import { network } from '@/config/net.config';
await network.setSiteUrl('https://user-custom-site.com');
```

---

## Routing

```ts
import { navigationService } from '@/routes';

navigationService.navigate('Home');      // back được
navigationService.replace('Login');    // không back
navigationService.goBack();
```

---

## Auth Store (Zustand)

```ts
import { useUserStore } from '@/stores/user';

const { sid, username, initialized } = useUserStore();

// Init
await useUserStore.getState().init();

// Login – cần truyền thêm siteUrl
await useUserStore.getState().login({
  usr: 'admin',
  pwd: 'password',
  siteUrl: 'https://your-site.erpnext.com',
});

// Logout
await useUserStore.getState().logout();
```

---

## Chạy dự án

```bash
npm install
npx expo start
npx expo start --android
npx expo start --ios
npm run lint
eas build -p android --profile preview
```

---

## Lưu ý

- `credentials.json` chứa thông tin nhạy cảm — **không commit**.
- Path alias `@/*` trỏ đến `src/*`.
- Frappe session có thể hết hạn — handle 401 bằng cách gọi `logout()` + `replace('Login')`.
