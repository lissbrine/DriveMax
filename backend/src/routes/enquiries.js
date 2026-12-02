import { Router } from 'express';
import prisma from '../prisma.js';

const router = Router();

// POST /api/enquiries
router.post('/', async (req, res, next) => {
  try {
    const { name, phone, email, message, carId } = req.body;

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ error: 'Name is required (min 2 characters)' });
    }
    if (!phone || phone.trim().length < 6) {
      return res.status(400).json({ error: 'Valid phone number required' });
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Valid email required' });
    }
    if (!message || message.trim().length < 10) {
      return res.status(400).json({ error: 'Message is required (min 10 characters)' });
    }

    let car = null;
    if (carId) {
      car = await prisma.car.findUnique({ where: { id: Number(carId) } });
      if (!car) {
        return res.status(400).json({ error: 'Invalid vehicle selected' });
      }
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        message: message.trim(),
        carId: car ? car.id : null,
      },
      include: { car: true },
    });

    res.status(201).json({
      id: enquiry.id,
      status: enquiry.status,
      vehicle: enquiry.car ? enquiry.car.name : null,
      createdAt: enquiry.createdAt,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/enquiries - list all enquiries
router.get('/', async (req, res, next) => {
  try {
    const enquiries = await prisma.enquiry.findMany({
      include: { car: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ count: enquiries.length, enquiries });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/enquiries/:id - update status
router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ error: 'Status must be new, contacted or closed' });
    }

    const enquiry = await prisma.enquiry.update({
      where: { id },
      data: { status },
    });

    res.json(enquiry);
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    next(err);
  }
});

export default router;
