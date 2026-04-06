// utils/validators.js
// REUSABLE VALIDATION FUNCTIONS
function validateEvent(event) {
 const errors = [];

 // Check title
 if (!event.title || event.title.trim() === '') {
 errors.push('Event title is required');
 } else if (event.title.length > 100) {
 errors.push('Title cannot exceed 100 characters');
 }

 // Check date
 if (!event.date) {
 errors.push('Event date is required');
 } else if (new Date(event.date) <= new Date()) {
 errors.push('Event date must be in the future');
 }

 // Check capacity
 if (!event.capacity || event.capacity < 1) {
 errors.push('Capacity must be at least 1');
 }

 return {
 isValid: errors.length === 0,
 errors: errors
 };
}
function validateEmail(email) {
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 return emailRegex.test(email);
}
function validatePassword(password) {
 if (password.length < 6) {
 return { isValid: false, message: 'Password must be at least 6 characters' };
 }
 return { isValid: true };
}
function validateUsername(username) {
  // Check if username exists and is between 3 and 20 characters
  return username && username.length >= 3 && username.length <= 20;
}

function validatePhoneNumber(phone) {
  // Basic regex for a 10-digit phone number
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
}

function validateUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (err) {
    return false;
  }
}

// EXPORT these functions so other files can use them
module.exports = { 
  validateEvent, 
  validateEmail, 
  validatePassword,
  validateUsername, 
  validatePhoneNumber, 
  validateUrl 
};