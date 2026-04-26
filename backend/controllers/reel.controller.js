import Reel from '../models/Reel.model.js';

export const getReels = async (req, res) => {
  try {
    const reels = await Reel.find({}).sort({ order: 1 });
    res.json(reels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createReel = async (req, res) => {
  try {
    const { title, videoUrl } = req.body;
    // Simple save without any scraping/fetching
    const reel = await Reel.create({ title, videoUrl });
    res.status(201).json(reel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateReel = async (req, res) => {
  try {
    const { title, videoUrl, order } = req.body;
    const reel = await Reel.findById(req.params.id);
    if (!reel) return res.status(404).json({ message: 'Reel not found' });

    reel.title = title !== undefined ? title : reel.title;
    reel.videoUrl = videoUrl || reel.videoUrl;
    reel.order = order !== undefined ? order : reel.order;

    const updated = await reel.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteReel = async (req, res) => {
  try {
    const reel = await Reel.findById(req.params.id);
    if (!reel) return res.status(404).json({ message: 'Reel not found' });
    await Reel.deleteOne({ _id: reel._id });
    res.json({ message: 'Reel removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
