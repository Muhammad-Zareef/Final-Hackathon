import Request from '../models/Request.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';

export const createRequest = async (req, res) => {
  try {
    const { title, description, category, urgency, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    const request = await Request.create({
      title,
      description,
      category: category || 'Other',
      urgency: urgency || 'Medium',
      tags: tags || [],
      requester: req.user.id,
      aiSummary: `${description.substring(0, 150)}...`,
      detectedUrgency: urgency || 'Medium',
      suggestedTags: tags || []
    });

    await request.populate('requester', 'name email location avatar trustScore skills');

    res.status(201).json({
      success: true,
      request
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllRequests = async (req, res) => {
  try {
    const { category, urgency, status, search } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (urgency) filter.urgency = urgency;
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const requests = await Request.find(filter)
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getRequestById = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Increment view count
    request.views += 1;
    await request.save();

    await request.populate([
      { path: 'requester', select: 'name email location avatar trustScore skills contributions' },
      { path: 'interestedHelpers', select: 'name email avatar trustScore skills' },
      { path: 'assignedHelper', select: 'name email avatar trustScore skills' }
    ]);

    res.status(200).json({
      success: true,
      request
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateRequest = async (req, res) => {
  try {
    let request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Check authorization
    if (request.requester.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this request' });
    }

    request = await Request.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('requester', 'name email avatar');

    res.status(200).json({
      success: true,
      request
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const interestedInRequest = async (req, res) => {
  try {
    let request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Check if already interested
    if (request.interestedHelpers.includes(req.user.id)) {
      return res.status(400).json({ success: false, message: 'Already interested in this request' });
    }

    request.interestedHelpers.push(req.user.id);
    request.helpCount += 1;
    await request.save();

    // Create notification for requester
    await Notification.create({
      user: request.requester,
      type: 'match',
      title: 'New helper interested!',
      content: `A helper is interested in your "${request.title}" request`,
      request: request._id,
      relatedUser: req.user.id
    });

    res.status(200).json({
      success: true,
      message: 'Marked as interested',
      request
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markAsSolved = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Check authorization
    if (request.requester.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to mark this request as solved' });
    }

    request.status = 'Solved';
    request.solvedAt = new Date();
    await request.save();

    // Update requester's stats
    const user = await User.findById(req.user.id);
    user.solvedRequests += 1;
    user.trustScore = Math.min(100, user.trustScore + 5);
    await user.save();

    // Update helper's stats if assigned
    if (request.assignedHelper) {
      const helper = await User.findById(request.assignedHelper);
      helper.contributions += 1;
      helper.trustScore = Math.min(100, helper.trustScore + 10);
      await helper.save();

      // Create notification for helper
      await Notification.create({
        user: request.assignedHelper,
        type: 'status_update',
        title: 'Request marked as solved!',
        content: `Your help on "${request.title}" was marked as solved`,
        request: request._id
      });
    }

    res.status(200).json({
      success: true,
      message: 'Request marked as solved',
      request
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    if (request.requester.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this request' });
    }

    await Request.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Request deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
