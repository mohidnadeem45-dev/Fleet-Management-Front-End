import { ArrowLeft, User, Mail, Phone, Briefcase, Building, ChevronRight, Lock, Bell, MapPin, Calendar, Edit2, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function ProfileScreen() {
  const navigate = useNavigate();
  
  // Editable fields
  const [fullName, setFullName] = useState('John Doe');
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [address, setAddress] = useState('1234 Fleet St, Los Angeles, CA 90001');
  const [dateOfBirth, setDateOfBirth] = useState('1985-06-15');
  const [emergencyContact, setEmergencyContact] = useState('+1 (555) 987-6543');
  const [emergencyName, setEmergencyName] = useState('Jane Doe');
  
  // Read-only fields
  const [email] = useState('john.doe@acme-logistics.com');
  const [role] = useState('Fleet Manager');
  const [companyCode] = useState('ACME-LOGISTICS');
  const [employeeId] = useState('EMP-7234');
  
  // UI states
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Store original values to detect changes
  const [originalValues] = useState({
    fullName,
    phone,
    address,
    dateOfBirth,
    emergencyContact,
    emergencyName,
  });

  const handleFieldChange = (setter: (value: string) => void, value: string) => {
    setter(value);
    setHasChanges(true);
  };

  const handleSave = () => {
    setShowSuccessModal(true);
    setIsEditing(false);
    setHasChanges(false);
    setTimeout(() => {
      setShowSuccessModal(false);
    }, 2000);
  };

  const handleCancel = () => {
    // Restore original values
    setFullName(originalValues.fullName);
    setPhone(originalValues.phone);
    setAddress(originalValues.address);
    setDateOfBirth(originalValues.dateOfBirth);
    setEmergencyContact(originalValues.emergencyContact);
    setEmergencyName(originalValues.emergencyName);
    setIsEditing(false);
    setHasChanges(false);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-profile" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-profile)" />
        </svg>
      </div>

      {/* Top Header - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6 flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </motion.button>
          <h1 className="text-xl text-white absolute left-1/2 transform -translate-x-1/2">
            Profile
          </h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsEditing(!isEditing)}
            className={`p-2 hover:bg-white/5 rounded-xl transition-colors ${
              isEditing ? 'bg-blue-500/20' : ''
            }`}
          >
            <Edit2 className={`w-5 h-5 ${isEditing ? 'text-blue-400' : 'text-white'}`} />
          </motion.button>
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content - Scrollable */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-8">
        {/* User Avatar Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center mb-6"
        >
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl mb-3">
              {fullName.split(' ').map(n => n[0]).join('')}
            </div>
            {isEditing && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-2 right-0 bg-blue-500 rounded-full p-2 shadow-lg"
              >
                <Edit2 className="w-4 h-4 text-white" />
              </motion.button>
            )}
          </div>
          <p className="text-lg text-white">{fullName}</p>
          <p className="text-sm text-white/60">{role}</p>
          <span className="text-xs px-3 py-1 bg-blue-500/20 text-blue-300 rounded-lg mt-2">
            {employeeId}
          </span>
        </motion.div>

        {/* Personal Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4 flex items-center gap-2">
            Personal Information
            {isEditing && <span className="text-xs text-blue-400">(Editable)</span>}
          </h3>
          
          {/* Full Name */}
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">Full Name *</label>
            <div className={`bg-white/5 rounded-lg p-3 flex items-center gap-3 ${
              isEditing ? 'ring-2 ring-blue-500/50' : ''
            }`}>
              <User className="w-5 h-5 text-blue-400" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => handleFieldChange(setFullName, e.target.value)}
                disabled={!isEditing}
                className="flex-1 bg-transparent text-white outline-none disabled:opacity-60"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">Phone Number *</label>
            <div className={`bg-white/5 rounded-lg p-3 flex items-center gap-3 ${
              isEditing ? 'ring-2 ring-blue-500/50' : ''
            }`}>
              <Phone className="w-5 h-5 text-blue-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => handleFieldChange(setPhone, e.target.value)}
                disabled={!isEditing}
                className="flex-1 bg-transparent text-white outline-none disabled:opacity-60"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          {/* Date of Birth */}
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">Date of Birth *</label>
            <div className={`bg-white/5 rounded-lg p-3 flex items-center gap-3 ${
              isEditing ? 'ring-2 ring-blue-500/50' : ''
            }`}>
              <Calendar className="w-5 h-5 text-blue-400" />
              <input
                type="date"
                value={dateOfBirth}
                onChange={(e) => handleFieldChange(setDateOfBirth, e.target.value)}
                disabled={!isEditing}
                className="flex-1 bg-transparent text-white outline-none disabled:opacity-60"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="text-xs text-white/50 mb-2 block">Address *</label>
            <div className={`bg-white/5 rounded-lg p-3 flex items-center gap-3 ${
              isEditing ? 'ring-2 ring-blue-500/50' : ''
            }`}>
              <MapPin className="w-5 h-5 text-blue-400" />
              <input
                type="text"
                value={address}
                onChange={(e) => handleFieldChange(setAddress, e.target.value)}
                disabled={!isEditing}
                className="flex-1 bg-transparent text-white outline-none disabled:opacity-60"
                placeholder="Enter your address"
              />
            </div>
          </div>
        </motion.div>

        {/* Emergency Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4 flex items-center gap-2">
            Emergency Contact
            {isEditing && <span className="text-xs text-blue-400">(Editable)</span>}
          </h3>
          
          {/* Emergency Contact Name */}
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">Contact Name *</label>
            <div className={`bg-white/5 rounded-lg p-3 flex items-center gap-3 ${
              isEditing ? 'ring-2 ring-blue-500/50' : ''
            }`}>
              <User className="w-5 h-5 text-orange-400" />
              <input
                type="text"
                value={emergencyName}
                onChange={(e) => handleFieldChange(setEmergencyName, e.target.value)}
                disabled={!isEditing}
                className="flex-1 bg-transparent text-white outline-none disabled:opacity-60"
                placeholder="Emergency contact name"
              />
            </div>
          </div>

          {/* Emergency Contact Phone */}
          <div>
            <label className="text-xs text-white/50 mb-2 block">Contact Phone *</label>
            <div className={`bg-white/5 rounded-lg p-3 flex items-center gap-3 ${
              isEditing ? 'ring-2 ring-blue-500/50' : ''
            }`}>
              <Phone className="w-5 h-5 text-orange-400" />
              <input
                type="tel"
                value={emergencyContact}
                onChange={(e) => handleFieldChange(setEmergencyContact, e.target.value)}
                disabled={!isEditing}
                className="flex-1 bg-transparent text-white outline-none disabled:opacity-60"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>
        </motion.div>

        {/* Company Information Section (Read-only) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4 flex items-center gap-2">
            Company Information
            <span className="text-xs text-white/40">(Read-only)</span>
          </h3>
          
          {/* Email (Read-only) */}
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">Email</label>
            <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3 opacity-60">
              <Mail className="w-5 h-5 text-blue-400" />
              <span className="flex-1 text-white text-sm">{email}</span>
            </div>
          </div>

          {/* Role (Read-only) */}
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">Role</label>
            <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3 opacity-60">
              <Briefcase className="w-5 h-5 text-blue-400" />
              <span className="flex-1 text-white text-sm">{role}</span>
            </div>
          </div>

          {/* Company Code (Read-only) */}
          <div>
            <label className="text-xs text-white/50 mb-2 block">Company Code</label>
            <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3 opacity-60">
              <Building className="w-5 h-5 text-blue-400" />
              <span className="flex-1 text-white text-sm">{companyCode}</span>
            </div>
          </div>
        </motion.div>

        {/* Security Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4">Security & Preferences</h3>
          
          {/* Change Password */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/change-password')}
            className="w-full bg-white/5 rounded-lg p-3 flex items-center gap-3 mb-3 hover:bg-white/10 transition-all"
          >
            <Lock className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">Change Password</span>
            <ChevronRight className="w-5 h-5 text-white/40" />
          </motion.button>

          {/* Enable Notifications */}
          <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
            <Bell className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">Enable Notifications</span>
            <button
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                notificationsEnabled ? 'bg-blue-500' : 'bg-white/20'
              }`}
            >
              <motion.div
                animate={{ x: notificationsEnabled ? 24 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 w-4 h-4 bg-white rounded-full"
              />
            </button>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <AnimatePresence mode="wait">
          {isEditing ? (
            <motion.div
              key="editing-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex gap-3"
            >
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleCancel}
                className="flex-1 bg-white/10 border border-white/20 text-white py-3 rounded-xl transition-colors hover:bg-white/20 flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancel
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                disabled={!hasChanges}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                Save Changes
              </motion.button>
            </motion.div>
          ) : (
            <motion.button
              key="edit-button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsEditing(true)}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <Edit2 className="w-5 h-5" />
              Edit Profile
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-1/2 transform -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3"
          >
            <Check className="w-5 h-5" />
            <span>Profile updated successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}