import Service from '../models/Service.model.js';

export const getServices = async (req, res) => {
  const services = await Service.find({}).sort({ order: 1 });
  res.json(services);
};

export const createService = async (req, res) => {
  const { title, description, tag, image } = req.body;
  const service = await Service.create({ title, description, tag, image });
  res.status(201).json(service);
};

export const updateService = async (req, res) => {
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
};

export const deleteService = async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) return res.status(404).json({ message: 'Service not found' });
  await Service.deleteOne({ _id: service._id });
  res.json({ message: 'Service removed' });
};
