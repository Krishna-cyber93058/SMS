# School Management System (Web Portal + React Native Android App)

A white-label, configurable **School Management System** built for Uttar Pradesh (UP Board / CBSE / ICSE) and Indian schools, running end-to-end with pre-seeded stateful demo data (`LocalStorage` on Web and `AsyncStorage` on Android) ready for future REST/GraphQL API integration.

---

## 1. Platform Role Distribution (Web vs Android App)

See [docs/ROLE_PLATFORM_MATRIX.md](./docs/ROLE_PLATFORM_MATRIX.md) for the complete UP School Responsibility & Platform Matrix:
- **Android Mobile App (8 Roles):** `Parent`, `Manager (Top Level)`, `Principal`, `Vice Principal`, `Class Teacher`, `Subject Teacher`, `Transport Incharge`, `Peon`
- **Web Portal (All 14 Roles):** Includes the 8 Mobile-enabled roles plus 6 Desktop-primary office roles (`Office Clerk`, `Accountant`, `Examination Incharge`, `Librarian`, `Lab Assistant`, `Front Desk / Receptionist`).

---

## 2. Running & Testing the Web Portal

```bash
npm install
npm run dev
```

Build production bundle:

```bash
npm run build
```

---

## 3. Running & Testing the React Native Android App (Expo)

```bash
cd mobile
npm install
npx expo start
```

- Scan the QR code using **Expo Go** on any Android phone, or press `a` if an Android Emulator is running.
- Use `npx expo export --platform android` to verify the Android JS bundle.

---

## 4. Demo Login Credentials (Password for All: `password123`)

| # | Role | Username / Email | Platform |
|---|------|------------------|----------|
| 1 | Manager (Top Level) | `manager@schoolerp.edu.in` | Web + Android App |
| 2 | Principal | `principal@schoolerp.edu.in` | Web + Android App |
| 3 | Vice Principal | `viceprincipal@schoolerp.edu.in` | Web + Android App |
| 4 | Class Teacher (10-A) | `classteacher@schoolerp.edu.in` | Web + Android App |
| 5 | Subject Teacher (Math) | `subjectteacher@schoolerp.edu.in` | Web + Android App |
| 6 | Office Clerk | `clerk@schoolerp.edu.in` | Web Portal |
| 7 | Accountant | `accountant@schoolerp.edu.in` | Web Portal |
| 8 | Examination Incharge | `exam@schoolerp.edu.in` | Web Portal |
| 9 | Librarian | `librarian@schoolerp.edu.in` | Web Portal |
| 10 | Lab Assistant | `lab@schoolerp.edu.in` | Web Portal |
| 11 | Transport Incharge | `transport@schoolerp.edu.in` | Web + Android App |
| 12 | Front Desk / Receptionist | `reception@schoolerp.edu.in` | Web Portal |
| 13 | Peon (Support Staff) | `peon@schoolerp.edu.in` | Android App + Web |
| 14 | Parent / Guardian | `parent@schoolerp.edu.in` | Android App + Web |

