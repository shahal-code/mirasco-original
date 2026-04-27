import SiteContent from '../models/SiteContent.model.js';

export const getContent = async (req, res) => {
  const content = await SiteContent.find({});
  res.json(content);
};

export const updateContent = async (req, res) => {
  const { key, value, section } = req.body;
  let content = await SiteContent.findOne({ key });

  if (content) {
    content.value = value;
    content.section = section || content.section;
    await content.save();
  } else {
    content = await SiteContent.create({ key, value, section });
  }

  res.json(content);
};

export const getSectionContent = async (req, res) => {
  const { section } = req.params;
  const content = await SiteContent.find({ section });
  res.json(content);
};
