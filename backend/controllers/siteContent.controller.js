import SiteContent from '../models/SiteContent.model.js';

export const getContent = async (req, res) => {
  try {
    const content = await SiteContent.find({});
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateContent = async (req, res) => {
  try {
    const { key, value, section } = req.body;
    
    // Upsert logic: Update if key exists, otherwise create
    const content = await SiteContent.findOneAndUpdate(
      { key },
      { value, section },
      { new: true, upsert: true }
    );
    
    res.json(content);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getSectionContent = async (req, res) => {
  try {
    const { section } = req.params;
    const content = await SiteContent.find({ section });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
