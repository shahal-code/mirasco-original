import Reel from '../models/Reel.model.js';

export const getReels = async (req, res) => {
  const reels = await Reel.find({}).sort({ order: 1 });
  res.json(reels);
};

export const createReel = async (req, res) => {
  const { title, videoUrl } = req.body;
  const reel = await Reel.create({ title, videoUrl });
  res.status(201).json(reel);
};

export const updateReel = async (req, res) => {
  const { title, videoUrl, order } = req.body;
  const reel = await Reel.findById(req.params.id);
  if (!reel) return res.status(404).json({ message: 'Reel not found' });

  reel.title = title !== undefined ? title : reel.title;
  reel.videoUrl = videoUrl || reel.videoUrl;
  reel.order = order !== undefined ? order : reel.order;

  const updated = await reel.save();
  res.json(updated);
};

export const deleteReel = async (req, res) => {
  const reel = await Reel.findById(req.params.id);
  if (!reel) return res.status(404).json({ message: 'Reel not found' });
  await Reel.deleteOne({ _id: reel._id });
  res.json({ message: 'Reel removed' });
};
