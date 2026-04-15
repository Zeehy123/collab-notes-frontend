let socket = null;

export const connectSocket = (onmessage) => {
  socket = new WebSocket("ws://127.0.0.1:8000/ws/notes/");

  socket.onopen = () => {
    console.log("WebSocket connected");
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log("Received from WebSocket:", data);
    onmessage(data);
  };

  socket.onclose = () => {
    console.log("WebSocket disconnected");
  };
};
export const sendMessage = (data) => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(data));
  }
};
