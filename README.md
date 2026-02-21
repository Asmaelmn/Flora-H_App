# 🌿 Flora - H
### At-Home HPV Self-Screening for Women · HealthXHer Hackathon 2026

---

## 🧬 The Problem

Cervical cancer caused by HPV is one of the most **preventable** cancers — yet it remains one of the most **underdiagnosed**. In Sweden alone:

- **~70%** of sexually active women will have an HPV infection at some point in their life
- Traditional screening (Pap smear, colposcopy) requires a clinic visit, which creates barriers: stigma, scheduling difficulties, geographic access, and anxiety
- Sweden's national screening programme (NKCx) only invites women **every 3–5 years** — leaving long gaps between tests
- Women with **risk factors** (family history, symptoms) have no way to monitor themselves between appointments

---

## 💡 Our Solution

**Flora - H** is a mobile application that enables women to **self-collect an HPV DNA sample at home** using a menstrual pad, track their sample through an ISO 15189-accredited lab, and receive and understand their results — all from their phone.


The test is based on peer-reviewed science (*BMJ 2024, bmj-2024-082655*) demonstrating that **HPV DNA shed into menstrual fluid** can be detected with the same clinical accuracy as standard hrHPV tests.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 📦 **Kit Registration** | Scan QR code or enter code manually to register your test kit |
| 🔬 **Real-Time Sample Tracking** | Live progress from kit registration → collection → lab → results |
| 📊 **Detailed Results** | Full HPV DNA panel: 14 high-risk types, HPV 16/18 genotyping, sample quality |
| 📁 **Test History** | Full history of past results with expandable detailed reports |
| 📚 **Education Hub** | Categorised content on HPV, Prevention, Testing, and Screening |
| ❓ **FAQ** | Evidence-based answers about accuracy, privacy, and Swedish healthcare |
| 👤 **Health Profile** | Personal risk factors, family history, symptoms, lifestyle, next screening date |
| 🧭 **Health Navigator** | In-app support: live chat, call, email to certified health navigators |
| 🏥 **Seamless Ordering** | Order a new kit with home delivery via PostNord in 3–5 business days |

---

## 📱 App Screens

### 🏠 Home
The dashboard gives users a quick health snapshot:
- Personalised welcome with name
- 3 key stats: tests completed, sample processing, days until next screening
- **Live sample tracking card** with progress bar and 5-step timeline
- Quick actions: Order Kit, View History, Schedule, Contact Navigator
- Health tip card (HPV education snippet)

### 📦 My Kit
Everything related to the physical test kit:
- **QR Code registration** button at the top — always accessible
- Kit status card (ID, type, registered date, active status)
- Step-by-step **sampling guide** (with video tutorial)
- Mark sample as collected button
- Reassurance messaging for first-time users

### 📊 Results
Full test results interface:
- **Current test status** with real-time progress and expected date
- **Test history** with expandable result cards:
  - Summary badge (Normal / Needs Follow-up)
  - Full HPV DNA breakdown (hrHPV, HPV 16, HPV 18, other types)
  - Sample quality indicator
  - Risk score
  - Follow-up recommendations if needed
- Export results button
- Direct access to Health Navigator modal

### 📚 Learn
Educational resource hub:
- Category filter: All · HPV · Testing · Prevention · General
- Featured content carousel (video-style cards)
- Full content library (7+ articles/videos)
- Collapsible **FAQ** section (5 evidence-based Q&As)

### 👤 Profile
Editable health profile:
- Personal info: name, age, location, email, phone, address
- Lab preferences (Karolinska Lab by default)
- Risk factors: family history, current symptoms, severity, duration
- Lifestyle: smoking, alcohol, exercise
- Previous screening history and results
- Risk score (Low / Moderate / High)
- Next scheduled screening date

---

## 🔬 The Science

Flora - H uses **PCR-based HPV DNA detection** targeting all **14 clinically validated high-risk HPV types**:

> HPV 16, 18, 31, 33, 35, 39, 45, 51, 52, 56, 58, 59, 66, 68

HPV-infected cells and free viral DNA are shed into menstrual fluid. The menstrual pad collects a passive sample — no swab, no clinic, no discomfort. The sample is then returned via PostNord to an **ISO 15189-accredited** laboratory where certified pathologists analyse it using the same PCR methodology as clinical tests.

**Sensitivity and specificity are equivalent to clinical cervical sampling** (BMJ 2024).

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo (SDK 52) |
| Navigation | React Navigation (Bottom Tabs) |
| Icons | Expo Vector Icons (Ionicons) |
| Language | JavaScript (JSX) |
| Styling | StyleSheet (React Native) |
| State | React Hooks (useState) |
| Data | Mock data layer (`data/mockData.js`) |
| Platform | Android & iOS |

---

## 🗂️ Project Structure

```
Flora-H/
├── App.js                  # Root navigator & tab bar
├── screens/
│   ├── HomeScreen.js       # Dashboard & sample tracking
│   ├── KitScreen.js        # Kit registration & sampling guide
│   ├── ResultsScreen.js    # Test results & history
│   ├── LearnScreen.js      # Education hub & FAQ
│   └── ProfileScreen.js    # User health profile
├── data/
│   └── mockData.js         # App data, user profile, test history
├── constants/
│   └── theme.ts            # Design system (colours, typography)
├── assets/
│   └── logo.png            # App logo
└── components/             # Shared UI components
```

---

## 🚀 Running the App

```bash
# Install dependencies
npm install

# Start with Expo
npx expo start

# For tunnel mode (physical device)
npx expo start --tunnel
```

Scan the QR code with **Expo Go** on Android or iOS.

---

## 🎯 Target Users

- Women aged **23–70** in Sweden (and beyond)
- Women with **risk factors** who want more frequent monitoring
- Women experiencing **symptoms** between scheduled screenings
- Women who face **barriers** to traditional clinic-based screening (anxiety, mobility, geography)
- Women who want **privacy and convenience** without compromising clinical accuracy

---

## 🔭 Roadmap

- [ ] Real QR code scanner integration (Expo Camera)
- [ ] Push notifications for result updates
- [ ] Backend API & user authentication
- [ ] Multi-language support (Swedish, French, Arabic, Spanish, Chinese)
- [ ] Integration with Swedish 1177 Vårdguiden healthcare portal
- [ ] Wearable data sync (Apple Health / Google Fit)
- [ ] AI-powered personalised risk assessment

---

## 👩‍💻 Team

Built at **HealthXHer Hackathon 2026** · Stockholm, Sweden

---

*Flora - H is a complementary screening tool and does not replace Sweden's national organised cervical screening programme (NKCx).*


```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
