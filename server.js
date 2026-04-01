const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* ---------------- USER ---------------- */

const UserSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model("User", UserSchema);

app.get("/api/users", async (req, res) => {
  const data = await User.find();
  res.json(data);
});

app.post("/api/users", async (req, res) => {
  const data = new User(req.body);
  await data.save();
  res.json(data);
});

app.put("/api/users/:id", async (req, res) => {
  const data = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

app.delete("/api/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

/* ---------------- PROJECT ---------------- */

const ProjectSchema = new mongoose.Schema({
  title: String
});

const Project = mongoose.model("Project", ProjectSchema);

app.get("/api/projects", async (req, res) => {
  const data = await Project.find();
  res.json(data);
});

app.post("/api/projects", async (req, res) => {
  const data = new Project(req.body);
  await data.save();
  res.json(data);
});

app.put("/api/projects/:id", async (req, res) => {
  const data = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

app.delete("/api/projects/:id", async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

/* ---------------- SERVICE ---------------- */

const ServiceSchema = new mongoose.Schema({
  name: String
});

const Service = mongoose.model("Service", ServiceSchema);

app.get("/api/services", async (req, res) => {
  const data = await Service.find();
  res.json(data);
});

app.post("/api/services", async (req, res) => {
  const data = new Service(req.body);
  await data.save();
  res.json(data);
});

app.put("/api/services/:id", async (req, res) => {
  const data = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

app.delete("/api/services/:id", async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

/* ---------------- REFERENCE ---------------- */

const ReferenceSchema = new mongoose.Schema({
  name: String
});

const Reference = mongoose.model("Reference", ReferenceSchema);

app.get("/api/references", async (req, res) => {
  const data = await Reference.find();
  res.json(data);
});

app.post("/api/references", async (req, res) => {
  const data = new Reference(req.body);
  await data.save();
  res.json(data);
});

app.put("/api/references/:id", async (req, res) => {
  const data = await Reference.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

app.delete("/api/references/:id", async (req, res) => {
  await Reference.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

/* ---------------- SERVER ---------------- */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});