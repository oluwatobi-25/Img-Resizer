const path = require('path')
const os = require('os')
const fs = require('fs')
const resizeImg = require('resize-img')
const { app, BrowserWindow, Menu, ipcMain, shell } = require('electron')


const isDev = process.env.NODE_ENV !== 'production';
const isMac = process.platform === "darwin"

let mainWindow;

//Create the window
function createWindow() {
    mainWindow = new BrowserWindow({
        title: "Image Resizer",
        width:  isDev ? 1000 : 800,
        height: 800,
        icon: path.join(__dirname, 'renderer/images/logo.ico'),
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: true,
            preload: path.join(__dirname, 'preload.js')
        }
    })

    //Open devtools if in dev env
    // if(isDev){
    //     mainWindow.webContents.openDevTools()
    // }


    mainWindow.loadFile(path.join(__dirname, './renderer/index.html'))

    mainWindow.on('closed', () => (mainWindow = null));
}


//Create About Window
function createAboutWindow() {
    const aboutwWindow = new BrowserWindow({
        title: "About Image Resizer",
        width:  300,
        height: 300,
        icon: path.join(__dirname, 'renderer/images/logo.ico'),
    })


    aboutwWindow.loadFile(path.join(__dirname, './renderer/about.html'))

}


//App is ready
app.whenReady().then(() => {
    createWindow()

    //Implement menu
    const mainMenu = Menu.buildFromTemplate(menu);
    Menu.setApplicationMenu(mainMenu);

    //Remove mainWindow from memory on close
    mainWindow.on('closed', () => (mainWindow = null))

      app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
       }
    })  
})

//Menu template
const menu = [
    ...(isMac ? [{
        label: app.name,
        submenut: [
            {
                label: 'About',
                click: createAboutWindow
            }
        ]
    }] : 
    []),
    {
        role: 'fileMenu',
    },
    ...(!isMac ? [{
        label: 'Help',
        submenu: [{
            label: 'About',
            click: createAboutWindow
        }]
    }]: [])
];


// Respond to ipcRenderer resize
ipcMain.on('image:resize', (e, options) => {
    options.dest = path.join(os.homedir(), 'imageresizer');
    resizeImage(options);
})

async function resizeImage({imgPath, width, height, dest}){
    try {
        const newPath = await resizeImg(fs.readFileSync(imgPath), {
            width: +width,
            height: +height
        })

        //Create Filename
        const filename = path.basename(imgPath);
        
        //Create dest folder if not exists
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest)
        }

        //write file to dest
        fs.writeFileSync(path.join(dest, filename), newPath);

        //Send success to render
        if (mainWindow) {
            mainWindow.webContents.send('image:done')
        }

        //Open dest folder
        shell.openPath(dest)


    } catch (error) {
        console.log(error)
    }
}

app.on('window-all-closed', () => { 
     if (!isMac) {
         app.quit()
     }
})   