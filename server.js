const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express(); 
const server = http.createServer(app); 
                                       
const io = new Server(server);        
                                    
// Statik dosyaları sunmak için
app.use(express.static(__dirname));



// Socket.IO bağlantısı
io.on('connection', (socket) => {
  console.log('Bir kullanıcı bağlandı.');

  // Örnek bir olay
  socket.on('comment', (data) => {
    console.log('Yorum alındı:', data);
    // Yorumları diğer istemcilere yayınla
    socket.broadcast.emit('remoteComment', data);
  });

  socket.on('disconnect', () => {
    console.log('Bir kullanıcı ayrıldı.');
  });
});


// Sunucuyu başlat
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});

