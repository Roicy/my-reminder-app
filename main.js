const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')

let win;

function createWindow () {
  win = new BrowserWindow({
    width: 350,  // 小组件通常窄一点
    height: 500,
    frame: false,       // 1. 去掉自带的标题栏和边框
    transparent: true,  // 2. 开启窗口透明 (关键!)
    hasShadow: false,   // 去掉窗口阴影，让它更像贴在桌面上的贴纸
    skipTaskbar: true,  // (可选) 不在任务栏显示图标，更像桌面挂件
    resizable: false,   // 禁止改变大小
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadFile('index.html')
  
  // 始终在所有窗口最上层 (如果你希望它像便利贴一样)
  // 或者是 win.setAlwaysOnTop(false) 把它当做背景
  // win.setAlwaysOnTop(true, "screen-saver") 
}

// --- 3. 开机自启动逻辑 ---
// 生产环境才生效 (打包后)，开发环境 npm start 不生效是正常的
const exeName = path.basename(process.execPath)
app.setLoginItemSettings({
  openAtLogin: true, // 开启登录自启
  openAsHidden: false,
  path: process.execPath,
  args: [
    '--process-start-args', `"--hidden"`
  ]
})

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// 监听从页面发来的“关闭软件”请求
ipcMain.on('close-app', () => {
  app.quit();
});

const nodemailer = require('nodemailer'); // 引入库

// --- 配置发件人信息 ---
// ⚠️ 请一定要替换成你自己的真实信息！
const transporter = nodemailer.createTransport({
    service: 'qq', // 如果是163邮箱，这里填 '163'
    auth: {
        user: 'balabalabala@qq.com', // 你的邮箱账号
        pass: 'balabalabalabal'   // 刚刚获取的【授权码】，不是登录密码！
    }
});

// 监听从界面发来的“发送邮件”请求
ipcMain.on('send-email-alert', (event, taskTitle) => {
    
    const mailOptions = {
        from: 'balabala<balabalabala@qq.com>', // 发件人（必须和上面user一致）
        to: 'balabala@qq.com',                   // 收件人（可以填你自己，用来测试）
        subject: '【提醒】任务到期：' + taskTitle, // 邮件标题
        text: `你的任务 "${taskTitle}" 已经到时间了，请及时处理！` // 邮件正文
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('邮件发送失败:', error);
        } else {
            console.log('邮件发送成功:', info.response);
        }
    });
});