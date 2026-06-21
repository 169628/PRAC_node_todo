const headers = {
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, Content-Length, X-Requested-With",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "PATCH, POST, GET,OPTIONS,DELETE",
  "Content-Type": "application/json",
};

const messageFormat = (res, code, data) => {
  res.writeHead(code, headers);
  res.write(JSON.stringify(data));
  res.end();
};

const successMessage = (res, data) => {
  messageFormat(res, 200, {
    success: true,
    data,
  });
};

const errorMessage = (res) => {
  messageFormat(res, 400, {
    success: false,
    message: "欄位未填寫正確，或無此 todo id",
  });
};

module.exports = { successMessage, errorMessage, headers };
