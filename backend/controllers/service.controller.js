import Service from '../models/Service.model.js';

export const getServices = async (req, res) => {
  try {
    const services = await Service.find({}).sort({ order: 1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createService = async (req, res) => {
  try {
    const { title, description, tag, image } = req.body;
    const service = await Service.create({ title, description, tag, image });
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateService = async (req, res) => {
  try {
    const { title, description, tag, image, order } = req.body;
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    service.title = title || service.title;
    service.description = description || service.description;
    service.tag = tag || service.tag;
    service.image = image || service.image;
    service.order = order !== undefined ? order : service.order;

    const updated = await service.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    await Service.deleteOne({ _id: service._id });
    res.json({ message: 'Service removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
