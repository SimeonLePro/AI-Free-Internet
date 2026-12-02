# AI-Free Internet 🚫🤖

**Less AI slop. More human creativity.**

AI-Free Internet is an open-source collection of [Tampermonkey](https://www.tampermonkey.net/) userscripts designed to blur unwanted images and content across various websites.

The goal is to make browsing the web more enjoyable by allowing users to filter out content they don't want to see, including AI-generated images and other unwanted content.

Each userscript targets a specific website and can be customized and expanded by the community.

## 🎯 Features

- 🌐 Website-specific filter lists.
- 🧩 Independent filters for each supported website.
- ⚡ Lightweight filtering rules.
- 🔧 Easy installation through uBlock Origin.
- 🤝 Community contributions welcome.
- 🔄 Regular maintenance and improvements.

## 📂 Filter Lists

| Website | Filter | Status |
|---|---|---|
| CrazyGames | [crazygames.user.js](filters/crazygames.user.js) | 🚧 In development |
| Y8 | [Y8.user.js](filters/Y8.user.js) | ✔ Finished |
| Poki | [poki.user.js](filters/poki.user.js) | 🚧 In development |
| Science Et vie | [science-et-vie.user.js](filters/science-et-vie.user.js) | ✔ Finished

*More websites will be added over time.*

## 📥 Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open the [AI-Free Internet repository](https://github.com/SimeonLePro/AI-Free-Internet).
3. Browse the `filters` folder.
4. Choose the userscript for the website you want to filter.
5. Open the corresponding `.user.js` file.
6. Click **Raw** to open the raw userscript.
7. Tampermonkey will prompt you to install it.
8. Click **Install**.

Repeat these steps for each website you want to filter.

### 🔄 Automatic Updates

AI-Free Internet userscripts support automatic updates through GitHub.

1. Open the Tampermonkey dashboard.
2. Go to **Utilities**.
3. Click **Check for userscript updates**.

Tampermonkey will check GitHub for available updates.

### 🌐 Supported Websites

Each website has its own userscript. Install only the ones you want to use.

## ⚠️ Limitations

AI detection is not perfect.

- Some AI-generated content may not be detected.
- Some human-created content may be incorrectly hidden.
- Website updates may break individual filters.
- Cosmetic filters cannot reliably identify every AI-generated image.

This project does not guarantee perfect AI detection.

## 🤝 Contributing

Contributions are welcome!

You can help by:

- Suggesting new websites.
- Reporting broken filters.
- Improving existing rules.
- Testing filters on different pages.
- Submitting pull requests.

Please make sure your filters do not unnecessarily hide normal website content.

## 📜 License

This project is licensed under the **MIT License**.

You are free to use, copy, modify, merge, publish, distribute, sublicense and sell copies of this project, provided that the original copyright notice and permission notice are included.

See the [LICENSE](LICENSE) file for details.

---

**AI-Free Internet**

*Less AI slop. More human creativity.*
