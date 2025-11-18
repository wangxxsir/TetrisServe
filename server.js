const express = require('express');
const WebSocket = require('ws');
const wssMap = ref({})
const app = express();
const server = app.listen(3333, () => {
  console.log('服务已启动: http://localhost:3333');
});

// WebSocket服务器监听同一个端口
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws, req) => {
  // 解析 roomId 参数
  const url = req.url; // "/?roomId=xxx"
  const params = new URLSearchParams(url.slice(2)); // 去掉 "/?"
  const roomId = params.get('roomId');
  wssMap[roomId] = ws;
  console.log('新连入 roomId:', roomId);

  ws.send('欢迎加入房间 ' + (roomId || '未知'));

  ws.on('close', () => {
    console.log('连接关闭:', roomId);
  });
  ws.on('message', (msg) => {
    console.log('收到消息:', msg);
    ws.send('我收到了: ' + msg);
  });
});
