// import { io } from "socket.io-client";

// const socket = io("http://localhost:7777", {
//   withCredentials: true,
//   autoConnect: false,
// });

// export default socket;



import { io } from "socket.io-client";

const socket = io("https://devnexus-backened.onrender.com", {
  withCredentials: true,
  autoConnect: false,
});

export default socket;