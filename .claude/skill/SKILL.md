# Project Context – React Native + TailwindCSS

## Overview
Đây là dự án mobile app sử dụng:

- React Native
- Expo (nếu có)
- TypeScript
- TailwindCSS thông qua NativeWind
- React Navigation
- Zustand/Redux (nếu có)
- Axios + React Query/TanStack Query
- Clean Architecture + Feature-based structure

Claude cần:
- Viết code sạch, dễ maintain
- Ưu tiên TypeScript strict mode
- Reuse component tối đa
- Không hardcode style inline nếu có thể dùng Tailwind class
- Ưu tiên functional component + hooks
- Tuân thủ convention hiện tại của project

---

# Tech Stack

## Core
- React Native
- TypeScript
- NativeWind (TailwindCSS cho React Native)
- React Navigation
- Axios
- React Query / TanStack Query
- React Hook Form + Zod/Yup validation

## Styling
Sử dụng `className` với NativeWind.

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