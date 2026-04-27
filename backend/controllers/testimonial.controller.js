import Testimonial from '../models/Testimonial.model.js';

export const getTestimonials = async (req, res) => {
  const testimonials = await Testimonial.find({}).sort({ order: 1 });
  res.json(testimonials);
};

export const createTestimonial = async (req, res) => {
  const { author, role, quote } = req.body;
  const testimonial = await Testimonial.create({ author, role, quote });
  res.status(201).json(testimonial);
};

export const updateTestimonial = async (req, res) => {
  const { author, role, quote, order } = req.body;
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });

  testimonial.author = author || testimonial.author;
  testimonial.role = role || testimonial.role;
  testimonial.quote = quote || testimonial.quote;
  testimonial.order = order !== undefined ? order : testimonial.order;

  const updated = await testimonial.save();
  res.json(updated);
};

export const deleteTestimonial = async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });
  await Testimonial.deleteOne({ _id: testimonial._id });
  res.json({ message: 'Testimonial removed' });
};
