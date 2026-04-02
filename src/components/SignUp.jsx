import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaUser, FaLock, FaEnvelope, FaMobileAlt,
    FaMapMarkerAlt, FaCity, FaGlobe, FaLanguage,
    FaBuilding, FaArrowRight, FaArrowLeft, FaCheck,
    FaSpinner
} from "react-icons/fa";
import { signUpUser, clearError } from "../Sign.js";

const InputField = ({ icon: Icon, type, name, value, onChange, placeholder, colSpan = false, error }) => (
    <div className={`relative ${colSpan ? 'sm:col-span-2' : ''}`}>
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300/70 z-10">
            <Icon size={16} />
        </div>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full bg-white/5 border ${error ? 'border-red-400 bg-red-400/5' : 'border-white/10'} rounded-2xl py-3.5 pl-12 pr-4 text-white placeholder:text-white/40 focus:bg-white/10 focus:border-blue-400 outline-none transition-all text-sm font-semibold backdrop-blur-sm`}
            required
        />
        {error && (
            <p className="text-red-400 text-xs font-bold mt-1 ml-2 absolute -bottom-5">{error}</p>
        )}
    </div>
);

const SignUp = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, successMessage } = useSelector((state) => state.auth);
    
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        motherTongue: "",
        address: "",
        pincode: "",
        city: "",
        district: "",
        state: "",
        country: ""
    });
    const [errors, setErrors] = useState({});
    const [isFetchingLocation, setIsFetchingLocation] = useState(false);

    // Clear error when leaving component
    useEffect(() => {
        return () => dispatch(clearError());
    }, [dispatch]);

    useEffect(() => {
        if (successMessage) {
            const timer = setTimeout(() => navigate("/signin"), 2000);
            return () => clearTimeout(timer);
        }
    }, [successMessage, navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;
        if (name === "mobile") {
            formattedValue = value.replace(/\D/g, '').slice(0, 10);
        } else if (name === "firstName" || name === "lastName") {
            formattedValue = value.replace(/[0-9]/g, '');
        } else if (name === "pincode") {
            formattedValue = value.replace(/\D/g, '').slice(0, 6);
        }

        setFormData((prev) => ({ ...prev, [name]: formattedValue }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleFetchLocation = () => {
        if (!navigator.geolocation) return alert("Geolocation not supported");
        setIsFetchingLocation(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await response.json();
                    if (data && data.address) {
                        setFormData((prev) => ({
                            ...prev,
                            pincode: data.address.postcode || prev.pincode,
                            address: data.address.road || data.address.suburb || prev.address,
                            city: data.address.city || data.address.town || prev.city,
                            district: data.address.state_district || prev.district,
                            state: data.address.state || prev.state,
                            country: data.address.country || prev.country
                        }));
                        setErrors({});
                    }
                } catch (err) { console.error(err); }
                finally { setIsFetchingLocation(false); }
            },
            () => setIsFetchingLocation(false)
        );
    };

    const validateStep1 = () => {
        let newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = "Required";
        if (!formData.lastName.trim()) newErrors.lastName = "Required";
        if (formData.mobile.length !== 10) newErrors.mobile = "10 digits";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = () => {
        let newErrors = {};
        if (!formData.city.trim()) newErrors.city = "Required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const nextStep = () => { if (validateStep1()) setStep(2); };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateStep2()) {
            dispatch(signUpUser({
                name: `${formData.firstName} ${formData.lastName}`,
                mobile: formData.mobile,
                email: formData.email,
                address: `${formData.address}${formData.city ? ', ' + formData.city : ''}${formData.state ? ', ' + formData.state : ''}`
            }));
        }
    };

    return (
        <div className="min-h-screen bg-[url('https://i.pinimg.com/736x/40/5e/c1/405ec13d579af33ed54239055e909764.jpg')] bg-cover bg-center flex items-center justify-center p-4 sm:p-8 font-['Nunito'] relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1c1005]/70 via-[#2a1a08]/65 to-[#1a0f05]/70 z-0" />
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl w-full bg-black/10 backdrop-blur-md rounded-[48px] shadow-2xl flex flex-col overflow-hidden border border-amber-200/25 relative z-10">
                <div className="w-full p-8 sm:p-12 md:p-14 flex flex-col justify-center">
                    <div className="mb-8 text-center lg:text-left">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                            Create <span className="text-blue-400">Account</span>
                        </h1>
                        <div className="text-blue-400/80 text-[10px] tracking-widest uppercase">
                            Step {step} of 2
                        </div>
                    </div>

                    <AnimatePresence>
                        {error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-xs font-bold text-center">{error}</motion.div>}
                        {successMessage && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 bg-green-500/10 border border-green-500/20 text-green-400 p-3 rounded-xl text-xs font-bold text-center">{successMessage}</motion.div>}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit}>
                        {step === 1 && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                    <InputField icon={FaUser} type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First Name" error={errors.firstName} />
                                    <InputField icon={FaUser} type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Surname" error={errors.lastName} />
                                    <InputField icon={FaEnvelope} type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" colSpan={true} />
                                    <InputField icon={FaMobileAlt} type="tel" name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="Mobile Number" error={errors.mobile} colSpan={true} />
                                </div>
                                <button type="button" onClick={nextStep} className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2">Next <FaArrowRight /></button>
                            </motion.div>
                        )}
                        {step === 2 && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                    <InputField icon={FaMapMarkerAlt} type="text" name="pincode" value={formData.pincode} onChange={handleInputChange} placeholder="Pincode" colSpan={true} />
                                    <InputField icon={FaBuilding} type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="Flat / Building" colSpan={true} />
                                    <InputField icon={FaCity} type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="City" error={errors.city} />
                                    <button type="button" onClick={handleFetchLocation} disabled={isFetchingLocation} className="sm:col-span-2 flex items-center justify-center gap-2 bg-pink-500/10 text-pink-300 rounded-2xl py-3">{isFetchingLocation ? <FaSpinner className="animate-spin" /> : <FaMapMarkerAlt />} {isFetchingLocation ? 'Fetching...' : 'Use Current Location'}</button>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <button type="button" onClick={() => setStep(1)} className="bg-white/5 text-white py-3 rounded-2xl flex items-center justify-center gap-2"><FaArrowLeft /> Back</button>
                                    <button type="submit" disabled={loading} className="bg-blue-600 text-white py-3 rounded-2xl flex items-center justify-center gap-2">{loading ? <FaSpinner className="animate-spin" /> : <FaCheck />} {loading ? 'Creating...' : 'Submit'}</button>
                                </div>
                            </motion.div>
                        )}
                    </form>
                    <div className="mt-8 pt-6 text-center border-t border-white/10">
                        <p className="text-white/60 text-sm">Already have an account? <Link to="/signin" className="text-blue-400 font-bold underline">Log In</Link></p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default SignUp;
