module.exports = async function (context, req) {
  const { username, password } = req.body || {};
 
  if (!username || !password) {
    context.res = { status: 400, body: { authenticated: false, message: "Username & Password required" } };
    return;
  }
 
  // For now mock authentication
  if (password === "Password123") {
    context.res = { status: 200, body: { authenticated: true, message: "Mock success" } };
  } else {
    context.res = { status: 401, body: { authenticated: false, message: "Mock failed. Try Password123" } };
  }
};
