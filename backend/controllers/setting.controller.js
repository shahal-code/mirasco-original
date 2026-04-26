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
    const { whatsappNumber, whatsappCountryCode, whatsappMessageTemplate, heroVideoUrl, heroVideoRotation } = req.body;
    
    // Validation
    if (whatsappNumber && !/^\d+$/.test(whatsappNumber.replace(/\s/g, ''))) {
      return res.status(400).json({ message: 'WhatsApp number must contain only digits' });
    }
    if (whatsappNumber && (whatsappNumber.length < 7 || whatsappNumber.length > 15)) {
      return res.status(400).json({ message: 'Invalid WhatsApp number length' });
    }

    let settings = await Setting.findOne();
    
    if (!settings) {
      settings = await Setting.create({});
    }

    settings.whatsappNumber = whatsappNumber !== undefined ? whatsappNumber : settings.whatsappNumber;
    settings.whatsappCountryCode = whatsappCountryCode !== undefined ? whatsappCountryCode : settings.whatsappCountryCode;
    settings.whatsappMessageTemplate = whatsappMessageTemplate !== undefined ? whatsappMessageTemplate : settings.whatsappMessageTemplate;
    settings.heroVideoUrl = heroVideoUrl !== undefined ? heroVideoUrl : settings.heroVideoUrl;
    settings.heroVideoRotation = heroVideoRotation !== undefined ? heroVideoRotation : settings.heroVideoRotation;

    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
