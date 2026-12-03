import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('24/7 Emergency Burst Pipe Repair');
  const [selectedPlumber, setSelectedPlumber] = useState('Auto-Assigned Nearest Master');
  const [estimatedPrice, setEstimatedPrice] = useState(119);

  const openBooking = ({ serviceTitle, plumberName, price } = {}) => {
    if (serviceTitle) setSelectedService(serviceTitle);
    if (plumberName) setSelectedPlumber(plumberName);
    if (price) setEstimatedPrice(price);
    setIsOpen(true);
  };

  const closeBooking = () => setIsOpen(false);

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        openBooking,
        closeBooking,
        selectedService,
        setSelectedService,
        selectedPlumber,
        setSelectedPlumber,
        estimatedPrice,
        setEstimatedPrice,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
