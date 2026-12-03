import Service from '../models/Service.js';
import Plumber from '../models/Plumber.js';
import Location from '../models/Location.js';
import Booking from '../models/Booking.js';
import Application from '../models/Application.js';
import { getDbStatus } from '../config/db.js';
import {
  initialServices,
  initialPlumbers,
  initialLocations,
  initialBookings,
} from '../seed/seedData.js';

// In-memory store when MongoDB is not running locally
const memoryStore = {
  services: [...initialServices],
  plumbers: [...initialPlumbers],
  locations: [...initialLocations],
  bookings: [...initialBookings],
  applications: [],
};

export const seedDatabaseIfEmpty = async () => {
  if (!getDbStatus()) return;
  try {
    const [srvCount, plmCount, locCount, bkgCount] = await Promise.all([
      Service.countDocuments(),
      Plumber.countDocuments(),
      Location.countDocuments(),
      Booking.countDocuments(),
    ]);
    if (srvCount === 0) {
      await Service.insertMany(initialServices.map(({ _id, ...rest }) => rest));
    }
    if (plmCount === 0) {
      await Plumber.insertMany(initialPlumbers.map(({ _id, ...rest }) => rest));
    }
    if (locCount === 0) {
      await Location.insertMany(initialLocations.map(({ _id, ...rest }) => rest));
    }
    if (bkgCount === 0) {
      await Booking.insertMany(initialBookings);
    }
    console.log('MongoDB seed check complete.');
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};

export const getServices = async (req, res) => {
  try {
    const { category, search } = req.query;
    let items;
    if (getDbStatus()) {
      const filter = {};
      if (category && category !== 'All') filter.category = category;
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } },
        ];
      }
      items = await Service.find(filter).sort({ popular: -1, startingPrice: 1 });
    } else {
      items = memoryStore.services.filter((s) => {
        const catOk = !category || category === 'All' || s.category === category;
        const q = (search || '').toLowerCase();
        const searchOk =
          !q ||
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q);
        return catOk && searchOk;
      });
    }
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getPlumbers = async (req, res) => {
  try {
    const { specialty, search, city } = req.query;
    let items;
    if (getDbStatus()) {
      const filter = {};
      if (specialty && specialty !== 'All') {
        filter.specialty = { $regex: specialty, $options: 'i' };
      }
      if (city && city !== 'All') filter.city = city;
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { specialty: { $regex: search, $options: 'i' } },
          { city: { $regex: search, $options: 'i' } },
        ];
      }
      items = await Plumber.find(filter).sort({ rating: -1, completedJobs: -1 });
    } else {
      items = memoryStore.plumbers.filter((p) => {
        const specOk =
          !specialty ||
          specialty === 'All' ||
          p.specialty.toLowerCase().includes(specialty.toLowerCase());
        const cityOk = !city || city === 'All' || p.city === city;
        const q = (search || '').toLowerCase();
        const searchOk =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.specialty.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q);
        return specOk && cityOk && searchOk;
      });
    }
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getLocations = async (req, res) => {
  try {
    const { region, search } = req.query;
    let items;
    if (getDbStatus()) {
      const filter = {};
      if (region && region !== 'All') filter.region = region;
      if (search) {
        filter.$or = [
          { city: { $regex: search, $options: 'i' } },
          { country: { $regex: search, $options: 'i' } },
          { zipCodes: { $regex: search, $options: 'i' } },
        ];
      }
      items = await Location.find(filter);
    } else {
      items = memoryStore.locations.filter((l) => {
        const regOk = !region || region === 'All' || l.region === region;
        const q = (search || '').toLowerCase();
        const searchOk =
          !q ||
          l.city.toLowerCase().includes(q) ||
          l.country.toLowerCase().includes(q) ||
          l.zipCodes.some((z) => z.toLowerCase().includes(q));
        return regOk && searchOk;
      });
    }
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createBooking = async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      customerEmail,
      address,
      city,
      serviceTitle,
      plumberName,
      urgency,
      scheduledDate,
      notes,
      estimatedPrice,
    } = req.body;

    if (!customerName || !customerPhone || !address || !serviceTitle) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required booking fields.',
      });
    }

    const bookingCode = `RIK-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      bookingCode,
      customerName,
      customerPhone,
      customerEmail: customerEmail || 'client@rikder.com',
      address,
      city: city || 'London',
      serviceTitle,
      plumberName: plumberName || 'Auto-Assigned Nearest Master',
      urgency: urgency || 'Standard',
      scheduledDate: scheduledDate || new Date().toISOString().split('T')[0],
      notes: notes || '',
      estimatedPrice: Number(estimatedPrice) || 99,
      status: urgency === 'Emergency 30-Min' ? 'Dispatched' : 'Confirmed',
    };

    let created;
    if (getDbStatus()) {
      created = await Booking.create(payload);
    } else {
      created = { ...payload, _id: `bkg-${Date.now()}`, createdAt: new Date().toISOString() };
      memoryStore.bookings.unshift(created);
    }

    res.status(201).json({ success: true, data: created });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getBookingByCode = async (req, res) => {
  try {
    const code = req.params.code.toUpperCase().trim();
    let booking;
    if (getDbStatus()) {
      booking = await Booking.findOne({ bookingCode: code });
    } else {
      booking = memoryStore.bookings.find((b) => b.bookingCode.toUpperCase() === code);
    }
    if (!booking) {
      return res.status(404).json({ success: false, message: `No booking found for code ${code}` });
    }
    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createApplication = async (req, res) => {
  try {
    const { fullName, email, phone, city, experienceYears, specialty, licenseNumber } = req.body;
    if (!fullName || !email || !phone || !city || !licenseNumber) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    const payload = {
      fullName,
      email,
      phone,
      city,
      experienceYears: Number(experienceYears) || 3,
      specialty: specialty || 'General Plumbing',
      licenseNumber,
      status: 'Under Review',
    };
    let created;
    if (getDbStatus()) {
      created = await Application.create(payload);
    } else {
      created = { ...payload, _id: `app-${Date.now()}`, createdAt: new Date().toISOString() };
      memoryStore.applications.unshift(created);
    }
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const calculateEstimate = (req, res) => {
  const { basePrice = 89, propertyType = 'Residential', urgency = 'Standard', floors = 1 } = req.body;
  let multiplier = 1;
  if (propertyType === 'Commercial') multiplier *= 1.45;
  if (propertyType === 'Villa / Estate') multiplier *= 1.25;
  if (urgency === 'Same-Day') multiplier *= 1.2;
  if (urgency === 'Emergency 30-Min') multiplier *= 1.4;
  const floorAdd = Math.max(0, Number(floors) - 1) * 18;
  const minEstimate = Math.round(Number(basePrice) * multiplier + floorAdd);
  const maxEstimate = Math.round(minEstimate * 1.22);

  res.json({
    success: true,
    data: {
      minEstimate,
      maxEstimate,
      sla: urgency === 'Emergency 30-Min' ? '25 - 30 mins' : urgency === 'Same-Day' ? '2 - 4 hours' : 'Scheduled Slot',
    },
  });
};
