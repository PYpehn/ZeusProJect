<div align="center">

<a href="https://github.com/YOUR_USERNAME/ZeusProject">
  <img src="https://c.tenor.com/NbtkMraaLtgAAAAd/tenor.gif" width="180" alt="ZeusProject icon"/>
</a>

# ⚡ ZeusProject

**A fast, clean game launcher to organize and launch your library.**

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Windows-lightgrey)
![Status](https://img.shields.io/badge/status-in%20development-orange)

[Features](#-features) • [Games](#-games) • [Installation](#-installation) • [Usage](#-usage) • [Roadmap](#-roadmap) • [Contributing](#-contributing)

</div>

---

## 📖 About

ZeusProject is a lightweight game launcher that puts all your games in one place. Add your installed games, launch them in one click, and keep your library organized without the bloat.

## ✨ Features

- 🚀 One-click game launching
- 📚 Unified game library
- 🖼️ Custom icons and covers
- 🔍 Search, sort, and filter
- ⚙️ Per-game launch options and arguments
- ⏱️ Playtime tracking
- 🌙 Dark mode
- 🪶 Lightweight and fast

## 🎮 Games

| Icon | Game | Status |
|------|------|--------|
| <img src="assets/gta6.png" width="40" alt="GTA 6"/> | Grand Theft Auto VI | 🕒 Planned |
| <img src="assets/game2.png" width="40" alt="Game"/> | Your game here | ✅ Supported |

> Add icons to the `assets/` folder and reference them in this table.

## 📸 Screenshots

<!-- Replace with real screenshots -->
| Library | Game Details |
|---------|--------------|
| ![Library](assets/screenshot-library.png) | ![Details](assets/screenshot-details.png) |

## 📦 Installation

### Requirements

- Windows 10 or Windows 11
- Git

### Build from source

```bash
git clone https://github.com/YOUR_USERNAME/ZeusProject.git
cd ZeusProject
```

Then install dependencies and run (adjust for your stack):

```bash
# Node / Electron
npm install
npm start

# or Python
pip install -r requirements.txt
python main.py
```

### Download

Prebuilt releases will be available on the [Releases](../../releases) page.

## 🕹️ Usage

1. Open ZeusProject.
2. Click **Add Game** and select the game's executable (`.exe`).
3. Pick a custom icon or cover (optional).
4. Press **Play**.

### Launch options

Set custom arguments per game in **Game Settings → Launch Options**, for example:

```
-windowed -novid
```

## 🗂️ Project Structure

```
ZeusProject/
├── assets/          # Icons, logos, screenshots
├── src/             # Source code
├── docs/            # Documentation
├── README.md
└── LICENSE
```

## 🛣️ Roadmap

- [x] Project setup
- [ ] Add and launch games
- [ ] Custom icons and covers
- [ ] Playtime tracking
- [ ] Auto-detect installed games
- [ ] Themes and customization
- [ ] Cloud sync for library

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a Pull Request

## ❓ FAQ

**Does ZeusProject include any games?**
No. It only launches games you already own and have installed.

**Is it free?**
Yes, it's open source under the MIT License.

## 📄 License

Released under the [MIT License](LICENSE).

## ⚠️ Disclaimer

ZeusProject is an independent project and is not affiliated with or endors
