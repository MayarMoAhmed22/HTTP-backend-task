const fs = require("fs");
//question 1
//
// const streamData = fs.createReadStream("./index.txt", {
// //   encoding: "utf-8",
//   highWaterMark: 64,
// });
// streamData.on("data", (chunk) => {
//   console.log(chunk);
// });

//question 2
// function copyFileUsingStreams(source, destination) {
//   const readStream = fs.createReadStream(source);
//   const writeStream = fs.createWriteStream(destination);

//   readStream.pipe(writeStream);
//   writeStream.on("finish", () => {
//     console.log("file copied using streams");
//   });
// }
// console.log(copyFileUsingStreams("./source.txt", "./destination.txt"));

// question 3

// const zlib = require("zlib");
// const { pipeline } = require("stream");
// function compressFile(source, destination) {
//   const readFile = fs.createReadStream(source);
//   const gzipStream = zlib.createGzip();
//   const writeStream = fs.createWriteStream(destination);
//   pipeline(readFile, gzipStream, writeStream, (err) => {
//     if (err) {
//       console.error("Pipeline failed:", err.message);
//     } else {
//       console.log("File compressed successfully");
//     }
//   });
// }
// console.log(compressFile("./index.txt","./index.txt.gz"));

// part 2 crud operation

// const http = require("http");
// const users = JSON.parse(fs.readFileSync("./Users.json", "utf-8"));
// const server = http.createServer((req, res) => {
//   let { url, method } = req;
//   //add user
//   if (url == "/add-user" && method == "POST") {
//     let data;
//     req.on("data", (chunk) => {
//       console.log(chunk);
//       data = JSON.parse(chunk);
//     });
//     req.on("end", () => {
//       const existEmail = users.find((user) => user.email == data.email);
//       if (existEmail) {
//         res.write("email exists");
//         res.end();
//         return;
//       }
//       users.push(data);
//       fs.writeFileSync("./Users.json", JSON.stringify(users));
//       res.write("user added successfully");
//       res.end();
//     });
//   }
//   // update
//   else if (url.startsWith("/update-user/") && method == "PATCH") {
//     const urlParts = url.split("/");
//     const userIdurl = urlParts[2];
//     let data;
//     req.on("data", (chunk) => {
//       data = JSON.parse(chunk);
//     });
//     req.on("end", () => {
//       const userId = users.find((user) => user.id == userIdurl);
//       if (userId) {
//         userId.name = data.name;
//         userId.age = data.age;
//         userId.email = data.email;
//         fs.writeFileSync("./Users.json", JSON.stringify(users));
//         res.write(JSON.stringify(users));
//         res.end();
//         return;
//       } else {
//         res.write({ message: "not found" });
//         res.end();
//         return;
//       }
//     });
//   }
//   //delete
//   else if (url.startsWith("/delete-user/") && method == "DELETE") {
//     const urlParts = url.split("/");
//     const userIdurl = urlParts[2];
//     let data;
//     req.on("data", (chunk) => {
//       data = JSON.parse(chunk);
//     });
//     req.on("end", () => {
//       const userIndex = users.findIndex((user) => user.id == userIdurl);
//       if (userIndex == -1) {
//         res.write({ message: "user id not found" });
//         res.end();
//         return;
//       }
//       users.splice(userIndex, 1);
//       fs.writeFileSync("./Users.json", JSON.stringify(users));
//       res.write(JSON.stringify(users));
//       res.end();
//     });
//   }
//   // get all user
//   else if (url == "/get-all-user" && method == "GET") {
//     res.write(JSON.stringify(users));
//     res.end();
//   }
//   //get user by id
//   else if (url.startsWith("/get-user-by-id/") && method == "GET") {
//     const urlParts = url.split("/");
//     const userIdurl = urlParts[2];

//     const userId = users.find((user) => user.id == userIdurl);
//     if (userId) {
//       res.write(JSON.stringify(userId));
//       res.end();
//       return;
//     } else {
//       res.write(JSON.stringify({ message: "not found" }));
//       res.end();
//     }
//   }
// });
// server.listen("3000", () => {
//   console.log("server is running at 3000 port");
// });

//part 3

//What is the Node.js Event Loop?
/*

 لو فى تاسك بسيط 
 nodejs بيشغلو بسرعة 
لاكن لو  تاسك اخد وقت فا 
node.js بيسيبو 
و يشغل الباقى 
فا eventloop byt2kd 2an kolo 2a4t8l wa 2an kol tasks 2at3mlt

*/

//What is Libuv and What Role Does It Play in Node.js?
/*
node.js bat call libuv to handle slow tasks bata5od wa2t zy Reading/writing files
and async tasks and anything take time 

*/

//How Does Node.js Handle Asynchronous Operations Under the Hood?

/* 
if task take time like fetch data node.js doesn't wait so it call libuv to handle it until it finish
them libuv give it when finished to node.js and eventloop checks for finished tasks   

*/

//What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
/*
call stack container that hold all tasks that needed to be executed
event queue container that hold the tasks that take time 
eventloop checks queue it it done ,it take it to stack and make this process over and over again

*/

//What is the Node.js Thread Pool and How to Set the Thread Pool Size?
/*
it's any  libuv  that help in async operation or anything take time
default size 4 threads
changing size by UV_THREADPOOL_SIZE

*/

//How Does Node.js Handle Blocking and Non-Blocking Code Execution?
/*
blocking code is that node  wait for any process take time it block the other from executing
until that task finish

nonblocking is that node doesnt wait it give the task that need time to execute to libuv and continues 
the code until that slow task finish
 */
