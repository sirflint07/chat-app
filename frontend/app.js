var socket = io()

io.connect('http://localhost:4000')

var message =  document.getElementById('message-input');
var handle = document.getElementById('handler');
var feedback  = document.getElementById('feedback');
var sendBtn =  document.getElementById('submit-btn')
var output = document.getElementById('chat-messages');

sendBtn.addEventListener('click', function(){
    socket.emit('chat', {
        message: message.value,
        handle: handle.value
    });
})

message.addEventListener('keydown', function(){
    socket.emit('typing', handle.value)
})

socket.on('chat', function(data) {
    output.innerHTML += `
       <div class="message-text" id="chat-messages">
            <strong>${data.handle}</strong>: <p>${data.message}</p>
        </div>
`;
    feedback.innerHTML = '';
})

socket.on('typing', function(data){
    feedback.innerHTML = `<p>${data} is typing a message</p>`
})