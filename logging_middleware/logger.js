require("dotenv").config();

const axios = require("axios");

const TOKEN = process.env.ACCESS_TOKEN;

async function Log(stack, level, packageName, message) {

  try {

    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzaXJpc2hhcmVkZHlnb3R0YW1AZ21haWwuY29tIiwiZXhwIjoxNzgwNjM1NjQ4LCJpYXQiOjE3ODA2MzQ3NDgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI5ZDkyYTFjOC05MWIzLTRlY2ItYjQ2OS1mMjBjZWY4MWIzNDMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJnb3R0YW0gc2lyaXNoYSIsInN1YiI6ImI1MmFkNjM4LWE4ZjQtNGYxNC05OTFiLTY2MTRiNDVhOGM4ZSJ9LCJlbWFpbCI6InNpcmlzaGFyZWRkeWdvdHRhbUBnbWFpbC5jb20iLCJuYW1lIjoiZ290dGFtIHNpcmlzaGEiLCJyb2xsTm8iOiIyM2JxMWE0OTEzIiwiYWNjZXNzQ29kZSI6IlFRZEVZeSIsImNsaWVudElEIjoiYjUyYWQ2MzgtYThmNC00ZjE0LTk5MWItNjYxNGI0NWE4YzhlIiwiY2xpZW50U2VjcmV0IjoidWh4SFdnbUZheG5IWXRTYSJ9.ngsSxQb9NJ75y972LKQTjTZPFRhqeQZaUWJDPs4P3tw`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Logged Successfully");
    console.log(response.data);

  } catch (err) {

    console.error(err.response?.data || err.message);
  }
}

module.exports = Log;