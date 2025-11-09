var express = require('express');
var socket = require('socket.io');

const app = express();
app.use(express.static('frontend'));

const server = app.listen('4000', () => {
    console.log('Server is running on port 4000');
})

var io = socket(server);

io.on('connection', function(socket) {
    console.log('New user connected')

    socket.on('chat', function(data) {
        io.sockets.emit('chat', data)
    })

    socket.on('typing', function(data){
        socket.broadcast.emit('typing',data)
    })
})