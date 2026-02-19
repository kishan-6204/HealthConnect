require('dotenv').config();
const mongoose = require('mongoose');
const Hospital = require('../models/Hospital');
const Doctor = require('../models/Doctor');

const doctorNames = [
  'Dr. Aisha Verma',
  'Dr. Rahul Menon',
  'Dr. Nisha Kapoor',
  'Dr. Vikram Sinha',
  'Dr. Fatima Khan',
  'Dr. Arjun Rao',
  'Dr. Meera Joshi',
  'Dr. Daniel Thomas'
];

const specialties = [
  'Cardiology',
  'Orthopedics',
  'Neurology',
  'Dermatology',
  'General Surgery',
  'Pediatrics',
  'ENT',
  'Gynecology'
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFrom(array) {
  return array[randomInt(0, array.length - 1)];
}

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  const hospitals = await Hospital.find().limit(50);

  const doctors = [];

  for (const hospital of hospitals) {
    const count = randomInt(2, 4);
    for (let i = 0; i < count; i += 1) {
      doctors.push({
        hospitalId: hospital._id,
        name: randomFrom(doctorNames),
        specialty: randomFrom(specialties),
        experienceYears: randomInt(2, 25),
        consultationFee: randomInt(300, 2000),
        rating: Number((Math.random() * 1.5 + 3.5).toFixed(1))
      });
    }
  }

  if (doctors.length > 0) {
    await Doctor.insertMany(doctors);
  }

  console.log(`Seeded ${doctors.length} doctors for ${hospitals.length} hospitals`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
