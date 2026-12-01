<div align="center">

<a href="https://github.com/PYpehn/ZeusProject">
  <img src="https://c.tenor.com/NbtkMraaLtgAAAAd/tenor.gif" width="180" alt="ZeusProject icon"/>
</a>

# ⚡ ZeusProject

**A fast, lightweight Minecraft launcher with instances, mods, and modpacks.**

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)
![Minecraft](https://img.shields.io/badge/minecraft-Java%20Edition-62b47a)
![Status](https://img.shields.io/badge/status-in%20development-orange)

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Roadmap](#-roadmap) • [Contributing](#-contributing)

</div>

---

## 📖 About

ZeusProject is a custom Minecraft: Java Edition launcher. Create separate instances for each version or modpack, install mod loaders in one click, and launch the game with the settings you want, all without the bloat.

## ✨ Features

- 🔐 Microsoft account login
- 📦 Multiple isolated instances (separate mods, saves, and settings)
- 🎮 Support for release versions and snapshots
- 🧩 Mod loader support: Fabric, Forge, NeoForge, and Quilt
- 📥 Modpack import (Modrinth `.mrpack`, CurseForge `.zip`)
- ☕ Automatic Java download and version matching
- 🧠 Per-instance RAM allocation and JVM arguments
- 🖼️ Custom instance icons and names
- 🌐 Server list with quick-join
- 👕 Skin preview
- 🌙 Dark mode
- 🪶 Lightweight and fast

## 📸 Screenshots

<!-- Replace with real screenshots -->
| Instances | Mod Manager |
|-----------|-------------|
| ![Instances](assets/screenshot-instances.png) | ![Mods](assets/screenshot-mods.png) |

## 📦 Installation

### Requirements

- Windows 10+, macOS, or Linux
- A Minecraft: Java Edition account (purchased)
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

1. Open ZeusProject and sign in with your Microsoft account.
2. Click **New Instance** and pick a Minecraft version.
3. (Optional) Choose a mod loader such as Fabric or Forge.
4. Add mods or import a modpack.
5. Press **Play**.

### Memory and JVM settings

Open **Instance Settings → Java** to set RAM and arguments, for example:

```
-Xmx4G -Xms2G
```

## 🗂️ Project Structure

```
ZeusProject/
├── assets/          # Icons, logos, screenshots
├── src/             # Launcher source code
│   ├── auth/        # Microsoft login
│   ├── instances/   # Instance management
│   ├── loaders/     # Fabric, Forge, NeoForge, Quilt
│   └── launch/      # Game launch logic
├── docs/            # Documentation
├── README.md
└── LICENSE
```

## 🛣️ Roadmap

- [x] Project setup
- [ ] Microsoft authentication
- [ ] Instance creation and launching
- [ ] Mod loader installer
- [ ] Modrinth and CurseForge integration
- [ ] Modpack import and export
- [ ] Skin manager
- [ ] Themes and customization
- [ ] Auto-updater

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a Pull Request

## ❓ FAQ

**Does ZeusProject include Minecraft?**
No. You need to own Minecraft: Java Edition. The launcher downloads game files from Mojang's official servers using your account.

**Which versions are supported?**
Release versions and snapshots of Java Edition.

**Is it free?**
Yes, it's open source under the MIT License.

## 📄 License

Released under the [MIT License](LICENSE).

## ⚠️ Disclaimer

ZeusProject is an independent project and is not affiliated with, endorsed by, or associated with Mojang Studios, Microsoft, or Minecraft. "Minecraft" is a trademark of Mojang Studios. ZeusProject does not distribute any game files.

---

<div align="center">

Made with ⚡ by [YOUR_NAME](https://github.com/YOUR_USERNAME)

</div>
