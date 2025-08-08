const express = require('express');
const User = require('../models/User');
const router = express.Router();

router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id).populate('followers').populate('following');
  res.json(user);
});

router.post('/:id/follow', async (req, res) => {
  const user = await User.findById(req.params.id);
  const follower = await User.findById(req.body.followerId);

  if (!user.followers.includes(follower._id)) {
    user.followers.push(follower._id);
    follower.following.push(user._id);
    await user.save();
    await follower.save();
  }

  res.json({ message: 'Followed' });
});

module.exports = router;
