# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

When a server is "listening", it is actively waiting for a incoming **requests** on a specified **port**. In this process, a **host** refers to the network address of a machine. To be more specific, we utilize **localhost**, which is just the network address of the computer you are on. Within these hosts, **ports** refer to a number that corresponds to a specific process or application on a host. Each port binds to a process/application, meaning that it is direct 1:1 relationship; only one port per process/application.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

When utilizing `http.createServer()` to create an HTTP server,the parameters used `req` and `res` refer to the **request** and **response** object. The `req` contains information about the request, such as the URL or method used, such as the `GET` method, which retrieves data. The `res` contains information regarding the response sent back, such as res methods, like `res.end()`, which is what contains the actual response, while also terminating the connection.

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

In regards to a server, **routing** is the process of
a server responding differently based on the
requested **endpoint**. Routing, utilizing `node:http`, entails using `if/else` statements with conditions handling different methods (`GET`, `POST`, `DELETE`) and URLS to land on the desired route. It is crucial to use `return` after calling `res.end()`, because it enables **flow control** which allows for an immediate exit to a handler function, avoiding further execution.
