# 🏝️ Catan Tracker

A mobile Android application for tracking opponents' resources during games of Settlers of Catan. Built with Capacitor, this app uses web technologies (HTML, CSS, JavaScript) packaged as a native Android app.

## 📱 Features

- **Player Setup**: Configure 2-6 players with custom names and color-coded tracking
- **Resource Management**: Track all 5 Catan resources (Wood 🪵, Brick 🧱, Wheat 🌾, Ore 🪨, Sheep 🐑)
- **Dice Configuration**: Assign resources to each dice roll number (2-12)
- **Robber Mechanics**: Block specific dice numbers when the robber is placed
- **Quick Purchases**: One-tap buttons to deduct resources for Roads, Settlements, Cities, and Development Cards
- **Game Reset**: Start fresh games while keeping player names

## 🎮 How to Use

1. **Setup**: Select the number of players (2-6) and enter opponent names
2. **Configure Dice**: Use the "Dice Config" button to assign which resources each player gets for each dice number
3. **Track Resources**: When dice are rolled, tap the corresponding number to auto-add resources
4. **Manual Adjustments**: Use +/- buttons to manually adjust resource counts
5. **Quick Purchases**: Tap purchase buttons to auto-deduct the required resources
6. **New Game**: Reset all resources and configurations when starting a new game

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, vanilla JavaScript
- **Mobile Framework**: [Capacitor](https://capacitorjs.com/) v7.0.0
- **Platform**: Android
- **Build Tool**: Gradle

## 🚀 Building & Testing

### Prerequisites

- [Node.js](https://nodejs.org/) (for Capacitor CLI)
- [Android Studio](https://developer.android.com/studio) with Android SDK
- Java JDK 17+

### Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Sync Web Assets to Android**
   ```bash
   npx cap sync android
   ```

3. **Open in Android Studio**
   ```bash
   npx cap open android
   ```

4. **Build & Run**
   - In Android Studio, click the green "Run" button
   - Select an emulator or connected device
   - The app will build and launch automatically

### Alternative: Build APK via Command Line

```bash
cd android
./gradlew assembleDebug
```

The APK will be generated at `android/app/build/outputs/apk/debug/app-debug.apk`

## 📂 Project Structure

```
CatanTracker/
├── www/              # Web assets for Capacitor
│   ├── index.html    # Main HTML file
│   ├── app.js        # Application logic
│   └── styles.css    # Styling
├── android/          # Android native project
├── capacitor.config.json  # Capacitor configuration
└── package.json      # Node dependencies
```

## 🎯 Screenshots

_To be added after testing on device_

## 📝 License

This project is open source and available for personal use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.
"# Catan-Tracker" 
