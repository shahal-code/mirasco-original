import Event from '../models/Event.model.js';

// @desc    Get all events
export const getEvents = async (req, res) => {
  const events = await Event.find({}).sort({ order: 1, createdAt: -1 });
  res.json(events);
};

// @desc    Get single event
export const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (event) {
    res.json(event);
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
};

// @desc    Create an event
export const createEvent = async (req, res) => {
  const { title, description, category, media, order, featured, displaySection } = req.body;

  if (!title || title.trim().length < 3) {
    return res.status(400).json({ message: 'Title must be at least 3 characters long' });
  }
  if (!description || description.trim().length < 10) {
    return res.status(400).json({ message: 'Description must be at least 10 characters long' });
  }
  if (!media || !Array.isArray(media) || media.length === 0) {
    return res.status(400).json({ message: 'At least one media item (image or video) is required' });
  }

  const event = new Event({
    title,
    description,
    category,
    displaySection: displaySection || 'portfolio',
    media: media || [],
    order: order || 0,
    featured: featured || false,
  });

  const createdEvent = await event.save();
  res.status(201).json(createdEvent);
};

// @desc    Update an event
export const updateEvent = async (req, res) => {
  const { title, description, category, media, order, featured, displaySection } = req.body;

  if (title && title.trim().length < 3) {
    return res.status(400).json({ message: 'Title must be at least 3 characters long' });
  }
  if (description && description.trim().length < 10) {
    return res.status(400).json({ message: 'Description must be at least 10 characters long' });
  }
  if (media !== undefined && (!Array.isArray(media) || media.length === 0)) {
    return res.status(400).json({ message: 'At least one media item is required' });
  }

  const event = await Event.findById(req.params.id);

  if (event) {
    event.title = title || event.title;
    event.description = description || event.description;
    event.category = category || event.category;
    event.displaySection = displaySection !== undefined ? displaySection : event.displaySection;
    event.media = media !== undefined ? media : event.media;
    event.order = order !== undefined ? order : event.order;
    event.featured = featured !== undefined ? featured : event.featured;

    const updatedEvent = await event.save();
    res.json(updatedEvent);
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
};

// @desc    Delete an event
export const deleteEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (event) {
    await Event.deleteOne({ _id: event._id });
    res.json({ message: 'Event removed' });
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
};

// @desc    Update event order
export const reorderEvents = async (req, res) => {
  const { events } = req.body;
  if (!events || !Array.isArray(events)) {
    return res.status(400).json({ message: 'Invalid payload' });
  }

  const updates = events.map(event => ({
    updateOne: {
      filter: { _id: event._id },
      update: { $set: { order: event.order } }
    }
  }));

  await Event.bulkWrite(updates);
  res.json({ message: 'Events reordered successfully' });
};
