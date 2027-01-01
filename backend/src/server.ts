import app from "./app";

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`smit-bootcamp-api listening on :${port}`);
});
