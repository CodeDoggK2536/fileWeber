# fileWeber

一个基于 Node.js 和 Express 的轻量文件浏览与管理服务。

A lightweight file browsing and management service built with Node.js and Express.

## 功能 / Features

- 文件目录浏览与搜索 / Browse and search files
- HTML、PDF 在线预览 / Preview HTML and PDF files
- 文件下载、上传、移动和删除 / Download, upload, move, and delete files
- 登录保护 / Password-protected access

## 运行 / Run

```bash
npm install
node server.js
```

服务默认运行在 `8899` 端口：

The service runs on port `8899` by default:

```text
http://localhost:8899
```

## 配置 / Configuration

复制或编辑 `config.json`，设置密码、端口和上传大小限制：

Edit `config.json` to set the password, port, and upload size limit:

```json
{
  "password": "your-password",
  "port": 8899,
  "maxFileSize": 10485760,
  "sessionMaxAge": 604800000,
  "sessionSecret": "change-this-secret"
}
```

登录凭据默认保留 7 天；`sessionMaxAge` 使用毫秒，可按需调整。

Login credentials are remembered for 7 days by default. `sessionMaxAge` is specified in milliseconds.

文件放入 `resource/` 目录后，登录页面即可浏览。该目录和本地配置文件默认不纳入 Git 版本控制。

Place files in `resource/` to browse them after login. The resource directory and local configuration files are ignored by Git by default.
