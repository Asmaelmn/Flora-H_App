# HealthHer - Guide d'Installation 🚀

## 📦 Fichiers à télécharger

Télécharge ces 8 fichiers depuis les messages ci-dessus :

### Racine du projet (HealthHer/)
1. **package.json**
2. **App.js**

### Dossier data/ (HealthHer/data/)
3. **mockData.js**

### Dossier screens/ (HealthHer/screens/)
4. **ProfileScreen.js**
5. **HomeScreen.js**
6. **KitScreen.js**
7. **ResultsScreen.js**
8. **LearnScreen.js**

---

## 📁 Structure à créer

```
HealthHer/
├── App.js                    ← Place ici
├── package.json              ← Place ici
├── data/
│   └── mockData.js          ← Place ici
└── screens/
    ├── ProfileScreen.js     ← Place ici
    ├── HomeScreen.js        ← Place ici
    ├── KitScreen.js         ← Place ici
    ├── ResultsScreen.js     ← Place ici
    └── LearnScreen.js       ← Place ici
```

---

## 🛠️ Installation étape par étape

### Étape 1 : Créer les dossiers
```bash
mkdir HealthHer
cd HealthHer
mkdir data
mkdir screens
```

### Étape 2 : Placer les fichiers
- Met **App.js** et **package.json** dans `HealthHer/`
- Met **mockData.js** dans `HealthHer/data/`
- Met tous les **Screen.js** dans `HealthHer/screens/`

### Étape 3 : Installer les dépendances
```bash
npm install
```

⚠️ Si tu n'as pas Expo CLI :
```bash
npm install -g expo-cli
```

### Étape 4 : Lancer l'app
```bash
npm start
```

### Étape 5 : Tester sur ton téléphone
1. Télécharge **Expo Go** sur ton téléphone
   - iOS : App Store
   - Android : Google Play
2. Scanne le QR code affiché dans le terminal
3. L'app se lance ! 📱

---

## 🎨 Résumé de l'app

### 5 écrans principaux :
1. **Profile** 👤 - Infos personnelles et profil santé
2. **Home** 🏠 - Dashboard et suivi d'échantillon
3. **Kit** 📦 - Enregistrement et guide de collecte
4. **Results** 📋 - Résultats des tests
5. **Learn** 📚 - Contenu éducatif

### Couleurs :
- Primary : #8B7AB8 (Violet doux)
- Secondary : #A8C9A3 (Vert sauge)
- Accent : #E8B4B8 (Rose)
- Background : #F9F7F4 (Beige chaud)

---

## ❓ Problèmes fréquents

**"Command not found: expo"**
```bash
npm install -g expo-cli
```

**Erreur de dépendances**
```bash
rm -rf node_modules package-lock.json
npm install
```

**QR code ne fonctionne pas**
- Vérifie que ton téléphone et PC sont sur le même WiFi
- Ou appuie sur `w` pour tester dans le navigateur

---

## 🚀 Pour ton hackathon

**Flux de démo (2-3 min) :**
1. **Profile** → Personnalisation selon facteurs de risque
2. **Home** → Suivi transparent de l'échantillon
3. **Kit** → Guide étape par étape rassurant
4. **Results** → Informations santé claires
5. **Learn** → Éducation contre la désinformation

**Points clés :**
✅ Supprime les barrières psychologiques (peur, anxiété)
✅ Accès pour populations mal desservies
✅ Parcours de soins complet
✅ Design accessible et rassurant

---

Bonne chance pour ton hackathon ! 🍀
