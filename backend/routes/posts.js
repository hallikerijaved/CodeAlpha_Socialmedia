const express = require('express');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const User = require('../models/User');
const router = express.Router();

// Middleware to get user from token
const getUser = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).send("Unauthorized");
  const decoded = jwt.verify(token, 'secret');
  req.userId = decoded.userId;
  next();
};

router.post('/', getUser, async (req, res) => {
  const post = new Post({ ...req.body, author: req.userId });
  await post.save();
  res.json(post);
});

router.get('/', async (req, res) => {
  const posts = await Post.find().populate('author').populate('comments');
  res.json(posts);
});

router.post('/:id/like', getUser, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post.likes.includes(req.userId)) {
    post.likes.push(req.userId);
    await post.save();
  }
  res.json(post);
});

router.post('/:id/comment', getUser, async (req, res) => {
  const comment = new Comment({
    postId: req.params.id,
    author: req.userId,
    content: req.body.content
  });
  await comment.save();

  const post = await Post.findById(req.params.id);
  post.comments.push(comment._id);
  await post.save();

  res.json(comment);
});

module.exports = router;
