import Setting from '../models/Setting.model.js';

export const getSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = await Setting.create({});
    }
    res.json(settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const { whatsappNumber, whatsappCountryCode, whatsappMessageTemplate } = req.body;
    let settings = await Setting.findOne();
    
    if (!settings) {
      settings = await Setting.create({});
    }

    settings.whatsappNumber = whatsappNumber !== undefined ? whatsappNumber : settings.whatsappNumber;
    settings.whatsappCountryCode = whatsappCountryCode !== undefined ? whatsappCountryCode : settings.whatsappCountryCode;
    settings.whatsappMessageTemplate = whatsappMessageTemplate !== undefined ? whatsappMessageTemplate : settings.whatsappMessageTemplate;

    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
