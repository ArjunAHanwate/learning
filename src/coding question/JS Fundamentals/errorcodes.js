// Error Code in JS

// code 200 is for "OK"
// code 404 is for "Not Found"
// code 500 is for "Internal Server Error"
// code 403 is for "Forbidden"
// code 401 is for "Unauthorized",
// code 400 is for "Bad Request",
// code 408 is for "Request Timeout",
// code 429 is for "Too Many Requests",
// code 502 is for "Bad Gateway",
// code 503 is for "Service Unavailable",
// code 504 is for "Gateway Timeout",
// code 505 is for "HTTP Version Not Supported",
// code 506 is for "Variant Also Negotiates",
// code 507 is for "Insufficient Storage",
// code 508 is for "Loop Detected",
// code 510 is for "Not Extended",
// code 511 is for "Network Authentication Required",

const resume = async () => {
  let response = await fetch("https://api.github.com/users/arjunhanwate");
  let data = await response.json();
  console.log(data);
};

resume();
