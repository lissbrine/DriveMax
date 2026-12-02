import { Router } from 'express';
import prisma from '../prisma.js';

const router = Router();

// GET /api/cars
// Query params: search, brand, maxPrice, sort (price-low|price-high|newest|oldest)
router.get('/', async (req, res, next) => {
  try {
    const { search, brand, maxPrice, sort } = req.query;

    const where = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (brand && brand !== 'All') {
      where.brand = brand;
    }

    if (maxPrice && maxPrice !== 'All') {
      const price = Number(maxPrice);
      if (!Number.isNaN(price)) {
        where.priceValue = { lte: price };
      }
    }

    let orderBy;
    switch (sort) {
      case 'price-low':
        orderBy = { priceValue: 'asc' };
        break;
      case 'price-high':
        orderBy = { priceValue: 'desc' };
        break;
      case 'newest':
        orderBy = { year: 'desc' };
        break;
      case 'oldest':
        orderBy = { year: 'asc' };
        break;
      default:
        orderBy = { id: 'asc' };
    }

    const cars = await prisma.car.findMany({ where, orderBy });

    res.json({
      count: cars.length,
      cars: cars.map(formatCar),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/cars/brands/list - unique brands (must be before /:id)
router.get('/brands/list', async (req, res, next) => {
  try {
    const brands = await prisma.car.findMany({
      distinct: ['brand'],
      select: { brand: true },
      orderBy: { brand: 'asc' },
    });
    res.json({ brands: brands.map((b) => b.brand) });
  } catch (err) {
    next(err);
  }
});

// GET /api/cars/:id
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid car id' });
    }

    const car = await prisma.car.findUnique({ where: { id } });
    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }

    res.json(formatCar(car));
  } catch (err) {
    next(err);
  }
});

function formatCar(car) {
  return {
    id: car.id,
    name: car.name,
    brand: car.brand,
    year: car.year,
    price: `$${car.priceValue.toLocaleString('en-US')}`,
    priceValue: car.priceValue,
    mileage: `${car.mileageKm.toLocaleString('en-US')} km`,
    mileageKm: car.mileageKm,
    transmission: car.transmission,
    fuel: car.fuel,
    color: car.color,
    description: car.description,
    image: car.image,
  };
}

export default router;
