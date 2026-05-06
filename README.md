# 📸 Image Resizer

A sleek and powerful desktop application built with **Electron** to quickly resize your images while maintaining quality. Whether you need to downscale for the web or prepare assets for a project, Image Resizer makes the process seamless and efficient.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-ISC-green.svg)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)

---

## ✨ Features

- 🚀 **Fast Processing**: Resize images in seconds using the high-performance `resize-img` engine.
- 🖼️ **Format Support**: Supports common image formats including **PNG, JPEG, and GIF**.
- 📏 **Custom Dimensions**: Manually set your desired width and height.
- 📂 **Automatic Organization**: Resized images are saved to a dedicated `imageresizer` folder in your home directory.
- 🔔 **Instant Feedback**: Real-time notifications for success or errors using `Toastify`.
- 📂 **Auto-Reveal**: Automatically opens the output folder once the resizing is complete.
- 🎨 **Modern UI**: Clean, intuitive interface built with a focus on user experience.

---

## 🛠️ Built With

- [Electron](https://www.electronjs.org/) - Framework for cross-platform desktop apps.
- [Electron Forge](https://www.electronforge.io/) - Tooling for packaging and distributing Electron applications.
- [resize-img](https://github.com/kevva/resize-img) - Core image resizing logic.
- [Toastify-js](https://github.com/apvarun/toastify-js) - Beautiful non-blocking notifications.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/img-enhancer.git
   cd img-enhancer
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm start
   ```

---

## 📦 Packaging & Distribution

This project uses **Electron Forge** for packaging.

- **To package the app for your current platform:**

  ```bash
  npm run package
  ```

- **To create installers (e.g., .exe, .deb, .zip):**
  ```bash
  npm run make
  ```

---

## 📖 How to Use

1. **Select Image**: Click the "Select an image to resize" box to choose a file from your computer.
2. **Set Dimensions**: The app will automatically load the original dimensions. Modify the **Width** and **Height** fields as needed.
3. **Resize**: Click the **Resize** button.
4. **Done**: A success notification will appear, and the folder containing your new image will open automatically.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions for new features or improvements, feel free to open an issue or submit a pull request.

## 📄 License

This project is licensed under the **ISC License**.
