const express = require("express");
const router = express.Router();
const Movie = require("../models/Movie");

router.post("/movies", async (req, res) => {
  try {
    const { title, director, rating } = req.body;

    if (!title || !director || !rating) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const movie = new Movie({ title, director, rating });
    await movie.save();

    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/movies/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/movies/:id", async (req, res) => {
  try {
    const { title, director, rating } = req.body;

    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      { title, director, rating },
      { new: true, runValidators: true }
    );

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/movies/:id", async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/movies/top-rated", async (req, res) => {
  try {
    const movies = await Movie.find({ rating: { $gt: 8 } });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;