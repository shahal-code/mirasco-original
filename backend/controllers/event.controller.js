import Event from '../models/Event.model.js';

// @desc    Get all events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find({}).sort({ order: 1, createdAt: -1 });
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create an event
// @route   POST /api/events
// @access  Private
export const createEvent = async (req, res) => {
  try {
    const { title, description, category, media, order, featured, displaySection } = req.body;

    // Proper Validation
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
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private
export const updateEvent = async (req, res) => {
  try {
    const { title, description, category, media, order, featured, displaySection } = req.body;

    // Proper Validation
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
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      await Event.deleteOne({ _id: event._id });
      res.json({ message: 'Event removed' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update event order (Showcase Control)
// @route   PUT /api/events/reorder
// @access  Private
export const reorderEvents = async (req, res) => {
  try {
    const { events } = req.body; // Array of { _id, order }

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
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
