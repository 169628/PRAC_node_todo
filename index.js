const http = require("http");
const { successMessage, errorMessage, headers } = require("./common");
require("dotenv").config();

let countId = 1000;
let todos = [];

const requestListener = (req, res) => {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
  });
  let title = null;
  req.on("end", () => {
    title = body ? JSON.parse(body).title : null;
  });
  const id = req.url.split("/").pop();

  if (req.url == "/todos" && req.method == "GET") {
    successMessage(res, todos);
  } else if (req.url == "/todos" && req.method == "POST") {
    req.on("end", () => {
      try {
        if (!title) {
          return errorMessage(res);
        }
        const todo = {
          title,
          id: countId,
        };
        todos.push(todo);
        countId++;
        successMessage(res, todos);
      } catch (error) {
        errorMessage(res);
      }
    });
  } else if (req.url == "/todos" && req.method == "DELETE") {
    todos = [];
    successMessage(res, todos);
  } else if (req.url.startsWith("/todos/") && req.method == "DELETE") {
    todos = todos.filter((i) => {
      return i.id != id;
    });
    successMessage(res, todos);
  } else if (req.url.startsWith("/todos/") && req.method == "PATCH") {
    req.on("end", () => {
      try {
        if (!title || !id) {
          return errorMessage(res);
        }
        let isIdExist = false;
        todos = todos.map((i) => {
          if (i.id == id) {
            isIdExist = true;
            i.title = title;
          }
          return i;
        });
        if (!isIdExist) {
          return errorMessage(res);
        }
        successMessage(res, todos);
      } catch (error) {
        errorMessage(res);
      }
    });
  } else if (req.method == "OPTIONS") {
    res.writeHead(200, headers);
    res.end();
  } else {
    res.writeHead(404, headers);
    res.write(
      JSON.stringify({
        success: false,
        message: "無此網站路由",
      }),
    );
    res.end();
  }
};

http.createServer(requestListener).listen(process.env.PORT || 3000);
