// Seed the database with the 30 DriveMax vehicles
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const cars = [
  { name: 'Mercedes-Benz C300', brand: 'Mercedes-Benz', year: 2023, priceValue: 45000, mileageKm: 12000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Experience luxury and performance with this premium Mercedes-Benz C300.', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200' },
  { name: 'BMW 5 Series', brand: 'BMW', year: 2022, priceValue: 38000, mileageKm: 18000, transmission: 'Automatic', fuel: 'Petrol', color: 'Blue', description: 'A perfect combination of comfort, technology and driving performance.', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200' },
  { name: 'Audi A6', brand: 'Audi', year: 2023, priceValue: 42000, mileageKm: 9000, transmission: 'Automatic', fuel: 'Petrol', color: 'Grey', description: 'Discover modern German engineering with the elegant Audi A6.', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200' },
  { name: 'Toyota Camry', brand: 'Toyota', year: 2023, priceValue: 32000, mileageKm: 8000, transmission: 'Automatic', fuel: 'Petrol', color: 'White', description: 'Enjoy reliability, comfort and modern technology with the Toyota Camry.', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200' },
  { name: 'Range Rover Sport', brand: 'Land Rover', year: 2023, priceValue: 75000, mileageKm: 10000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Experience premium SUV luxury and commanding road presence.', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200' },
  { name: 'Porsche 911', brand: 'Porsche', year: 2022, priceValue: 110000, mileageKm: 6000, transmission: 'Automatic', fuel: 'Petrol', color: 'Silver', description: 'Discover iconic sports car performance and timeless Porsche design.', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200' },
  { name: 'Lexus RX 350', brand: 'Lexus', year: 2023, priceValue: 55000, mileageKm: 11000, transmission: 'Automatic', fuel: 'Petrol', color: 'Grey', description: 'Enjoy refined comfort, elegant styling and advanced technology.', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200' },
  { name: 'Tesla Model 3', brand: 'Tesla', year: 2024, priceValue: 40000, mileageKm: 5000, transmission: 'Automatic', fuel: 'Electric', color: 'White', description: 'Experience electric driving with modern technology and impressive efficiency.', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200' },
  { name: 'Honda Accord', brand: 'Honda', year: 2022, priceValue: 28000, mileageKm: 20000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A stylish sedan offering everyday practicality and comfortable driving.', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200' },
  { name: 'Ford Mustang GT', brand: 'Ford', year: 2023, priceValue: 52000, mileageKm: 7000, transmission: 'Automatic', fuel: 'Petrol', color: 'Red', description: 'Enjoy legendary American muscle car performance and bold styling.', image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=1200' },
  { name: 'Chevrolet Camaro', brand: 'Chevrolet', year: 2022, priceValue: 48000, mileageKm: 9500, transmission: 'Automatic', fuel: 'Petrol', color: 'Yellow', description: 'A powerful sports coupe built for exciting driving experiences.', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200' },
  { name: 'Nissan Altima', brand: 'Nissan', year: 2023, priceValue: 26000, mileageKm: 14000, transmission: 'Automatic', fuel: 'Petrol', color: 'Silver', description: 'A comfortable and practical sedan with modern features.', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200' },
  { name: 'Hyundai Sonata', brand: 'Hyundai', year: 2023, priceValue: 27000, mileageKm: 12500, transmission: 'Automatic', fuel: 'Petrol', color: 'White', description: 'Modern design meets comfort and everyday driving convenience.', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200' },
  { name: 'Kia Sportage', brand: 'Kia', year: 2023, priceValue: 31000, mileageKm: 10000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A versatile SUV designed for comfort, practicality and adventure.', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200' },
  { name: 'Volkswagen Golf GTI', brand: 'Volkswagen', year: 2022, priceValue: 34000, mileageKm: 15000, transmission: 'Automatic', fuel: 'Petrol', color: 'Grey', description: 'A sporty hatchback combining everyday practicality with exciting performance.', image: 'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=1200' },
  { name: 'Lamborghini Huracan', brand: 'Lamborghini', year: 2022, priceValue: 230000, mileageKm: 4000, transmission: 'Automatic', fuel: 'Petrol', color: 'Orange', description: 'Experience exotic Italian engineering and breathtaking supercar performance.', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200' },
  { name: 'Ferrari 488 GTB', brand: 'Ferrari', year: 2021, priceValue: 250000, mileageKm: 5000, transmission: 'Automatic', fuel: 'Petrol', color: 'Red', description: 'An extraordinary Italian sports car with unmistakable Ferrari styling.', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200' },
  { name: 'Bentley Continental GT', brand: 'Bentley', year: 2022, priceValue: 190000, mileageKm: 8000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Exceptional craftsmanship, refined luxury and grand touring performance.', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200' },
  { name: 'Rolls-Royce Ghost', brand: 'Rolls-Royce', year: 2022, priceValue: 310000, mileageKm: 3000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Experience extraordinary luxury and exceptional attention to detail.', image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1200' },
  { name: 'Jaguar F-Type', brand: 'Jaguar', year: 2021, priceValue: 65000, mileageKm: 9000, transmission: 'Automatic', fuel: 'Petrol', color: 'Blue', description: 'A beautifully designed sports car with dynamic performance.', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200' },
  { name: 'Mazda CX-5', brand: 'Mazda', year: 2023, priceValue: 30000, mileageKm: 13000, transmission: 'Automatic', fuel: 'Petrol', color: 'Red', description: 'A refined SUV with attractive styling and everyday versatility.', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200' },
  { name: 'Subaru WRX', brand: 'Subaru', year: 2022, priceValue: 33000, mileageKm: 16000, transmission: 'Manual', fuel: 'Petrol', color: 'Blue', description: 'A performance-focused sedan with a strong motorsport heritage.', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200' },
  { name: 'Jeep Wrangler', brand: 'Jeep', year: 2023, priceValue: 43000, mileageKm: 8500, transmission: 'Automatic', fuel: 'Petrol', color: 'Green', description: 'Built for adventure with rugged styling and off-road capability.', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200' },
  { name: 'Volvo XC90', brand: 'Volvo', year: 2023, priceValue: 58000, mileageKm: 11000, transmission: 'Automatic', fuel: 'Hybrid', color: 'Silver', description: 'A sophisticated family SUV with comfort, safety and Scandinavian design.', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200' },
  { name: 'Maserati Ghibli', brand: 'Maserati', year: 2022, priceValue: 62000, mileageKm: 10000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Italian elegance meets distinctive styling and sporty performance.', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200' },
  { name: 'Acura MDX', brand: 'Acura', year: 2023, priceValue: 49000, mileageKm: 12000, transmission: 'Automatic', fuel: 'Petrol', color: 'White', description: 'A premium SUV offering space, comfort and modern technology.', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200' },
  { name: 'Cadillac Escalade', brand: 'Cadillac', year: 2023, priceValue: 85000, mileageKm: 7000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A commanding luxury SUV with a spacious interior and bold presence.', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200' },
  { name: 'Toyota Land Cruiser', brand: 'Toyota', year: 2022, priceValue: 78000, mileageKm: 20000, transmission: 'Automatic', fuel: 'Diesel', color: 'White', description: 'Legendary durability and off-road capability in a premium SUV.', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200' },
  { name: 'BMW X5', brand: 'BMW', year: 2023, priceValue: 68000, mileageKm: 9000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A premium SUV delivering impressive performance and luxurious comfort.', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200' },
  { name: 'Mercedes-Benz G63 AMG', brand: 'Mercedes-Benz', year: 2023, priceValue: 175000, mileageKm: 6000, transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'The iconic G-Class combines powerful performance with exceptional luxury.', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200' },
];

async function main() {
  console.log('Clearing existing cars...');
  await prisma.enquiry.deleteMany();
  await prisma.car.deleteMany();

  console.log('Seeding 30 cars...');
  for (const car of cars) {
    await prisma.car.create({ data: car });
  }

  const count = await prisma.car.count();
  console.log(`Done. ${count} cars in database.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
