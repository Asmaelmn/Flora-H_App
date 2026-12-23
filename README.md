# Flora - H

**At-home HPV self-screening for women.** Register a test kit, follow the sample to the lab, read and understand the results — from a phone.

Built at the HealthXHer hackathon 2026 in Stockholm.

> **This is a hackathon prototype, not a medical product.** There is no backend, no laboratory and no real test: every screen is filled with invented data for one fictional user, Emma Andersson. Nothing in the app should be used to make a health decision.

## Live demo

**[flora-happ.vercel.app](https://flora-happ.vercel.app)** — the same code exported to the web with `npm run build:web` and served as a static site. It is a phone app, so it looks best in a narrow window.

## The problem

Cervical cancer caused by HPV is one of the most preventable cancers, and one of the most underdiagnosed. Screening means a clinic visit, which brings stigma, scheduling and distance into the way; Sweden's national programme invites women every three to five years, so women with risk factors have no way to check anything in between.

The test the prototype is built around comes from a 2024 BMJ study ([bmj-2024-082655](https://www.bmj.com/content/387/bmj-2024-082655)): HPV DNA shed into menstrual fluid can be detected with an accuracy comparable to a standard hrHPV test. A menstrual pad collects the sample passively — no swab, no clinic.

## What the app does

| Screen | What it shows |
|---|---|
| **Home** | Health snapshot, live tracking of the current sample, quick actions |
| **My Kit** | Kit registration, step-by-step sampling guide, mark the sample as collected |
| **Results** | Current test status, history, full HPV panel per test, follow-up advice |
| **Learn** | Articles and videos on HPV, prevention, testing and screening, plus an FAQ |
| **Profile** | Personal details, risk factors, lifestyle, screening history, next screening date |

Results are presented as a real panel would be: the 14 high-risk HPV types, HPV 16 and 18 genotyped separately, sample quality, a risk score, and a plain-language explanation of what the result means and what happens next.

## What is real and what is not

| | |
|---|---|
| Interface, navigation, screens | Built and working |
| Result presentation and education content | Written from the published literature |
| QR code scanning | Mocked: the button opens a confirmation, no camera |
| Lab, kit, delivery, chat with a navigator | Mocked |
| Accounts, backend, storage | None: data lives in `data/mockData.js` and resets on reload |

## Tech

React Native with Expo (SDK 54), React Navigation bottom tabs, Expo Vector Icons, StyleSheet for styling, React hooks for state. The web demo is the same code exported with `expo export --platform web` and served as a static site.

```
App.js                  Root navigator and tab bar
components/
  DemoBanner.js         The "prototype, fictional data" banner
screens/
  HomeScreen.js         Dashboard and sample tracking
  KitScreen.js          Kit registration and sampling guide
  ResultsScreen.js      Results and history
  LearnScreen.js        Education hub and FAQ
  ProfileScreen.js      Health profile
data/
  mockData.js           Colours, fictional user, kit, results
```

Mock dates are built relative to today, so the demo never shows a sample that was sent to the lab a year ago.

## Running it

```bash
npm install

npm start        # Expo, then scan the QR code with Expo Go
npm run web      # in a browser
npm run lint
npm run build:web  # static export into dist/
```

## What would come next

- A real QR scanner with Expo Camera
- A backend with authentication, and push notifications when a result lands
- Swedish, French, Arabic, Spanish and Chinese
- Integration with 1177 Vårdguiden

## Authors

Built at HealthXHer 2026, Stockholm.

---

Flora - H is a prototype of a complementary screening tool. It does not replace Sweden's national cervical screening programme (NKCx), and it is not a medical device.
