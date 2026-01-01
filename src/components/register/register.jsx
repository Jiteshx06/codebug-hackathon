
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Notification = ({ message, type, onClose }) => (
    <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -50, scale: 0.9 }}
        className={`fixed top-10 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-md border border-white/10 ${type === "success" ? "bg-green-500/80 text-white" : "bg-red-500/80 text-white"
            }`}
    >
        <span className="font-semibold tracking-wide">{message}</span>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    </motion.div>
);

const SuccessView = ({ onHome }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center p-8"
    >
        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-green-500/50">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Registration Successful!</h2>
        <p className="text-white/60 mb-8 max-w-md">
            Your team has been registered successfully. Get ready to hack!
        </p>
        <button
            onClick={onHome}
            className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all border border-white/10"
        >
            Back to Home
        </button>
    </motion.div>
);


const InputField = ({ label, name, type = "text", value, onChange, error, placeholder }) => (
    <div className="flex flex-col gap-2 mb-4">
        <label className="text-white text-sm font-semibold tracking-wide ml-1">{label}</label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full bg-white/10 border ${error ? "border-red-500" : "border-white/20"
                } rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300 backdrop-blur-md`}
        />
        {error && <span className="text-red-400 text-xs ml-1">{error}</span>}
    </div>
);

const Register = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [direction, setDirection] = useState(0);
    const [notification, setNotification] = useState(null); // { message, type }
    const [isSuccess, setIsSuccess] = useState(false);

    const [formData, setFormData] = useState({
        teamName: "",
        leaderName: "",
        leaderPhone: "",
        leaderEmail: "",

        member2Name: "",
        member2Phone: "",
        member2Email: "",

        member3Name: "",
        member3Phone: "",
        member3Email: "",

        member4Name: "",
        member4Phone: "",
        member4Email: "",

        collegeName: "",
        captchaInput: "",
    });

    const [errors, setErrors] = useState({});
    const [captcha, setCaptcha] = useState({ q: "", a: 0 });

    useEffect(() => {
        generateCaptcha();
    }, []);

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                setNotification(null);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    const generateCaptcha = () => {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        setCaptcha({ q: `${num1} + ${num2}`, a: num1 + num2 });
    };

    const validateRegex = (name, value) => {
        if (name.includes("Email")) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Invalid email address";
        }
        if (name.includes("Phone")) {
            return /^\d{10}$/.test(value) ? "" : "Phone must be 10 digits";
        }
        if (name.includes("Name") || name === "teamName" || name === "collegeName") {
            return value.trim().length > 0 ? "" : "This field is required";
        }
        return "";
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        const error = validateRegex(name, value);
        setErrors((prev) => ({ ...prev, [name]: error }));
    };

    const validateStep = (currentStep) => {
        let isValid = true;
        let newErrors = {};

        const fieldsToValidate = [];
        if (currentStep === 1) {
            fieldsToValidate.push("teamName", "leaderName", "leaderPhone", "leaderEmail");
        } else if (currentStep === 2) {
            fieldsToValidate.push(
                "member2Name", "member2Phone", "member2Email",
                "member3Name", "member3Phone", "member3Email",
                "member4Name", "member4Phone", "member4Email"
            );
        } else if (currentStep === 3) {
            fieldsToValidate.push("collegeName");
            if (parseInt(formData.captchaInput) !== captcha.a) {
                newErrors.captchaInput = "Incorrect captcha answer";
                isValid = false;
                setNotification({ message: "Incorrect Captcha! Please try again.", type: "error" });
            }
        }

        fieldsToValidate.forEach((field) => {
            const error = validateRegex(field, formData[field]);
            if (error) {
                newErrors[field] = error;
                isValid = false;
            }
        });

        if (!isValid && !newErrors.captchaInput) {
            setNotification({ message: "Please fix errors before proceeding.", type: "error" });
        }

        setErrors((prev) => ({ ...prev, ...newErrors }));
        return isValid;
    };

    const nextStep = () => {
        if (validateStep(step)) {
            setDirection(1);
            setStep((prev) => prev + 1);
        }
    };

    const prevStep = () => {
        setDirection(-1);
        setStep((prev) => prev - 1);
    };

    const handleSubmit = () => {
        if (validateStep(3)) {
            setIsSuccess(true);
            setNotification({ message: "Registration Successful!", type: "success" });
        } else {
            console.log("Validation failed");
        }
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#151515] relative overflow-hidden py-20 px-4">
            {/* Background/Gradient Blobs */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[100px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[100px]" />

            <AnimatePresence>
                {notification && (
                    <Notification
                        message={notification.message}
                        type={notification.type}
                        onClose={() => setNotification(null)}
                    />
                )}
            </AnimatePresence>

            <div className="w-full max-w-4xl z-10">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2 font-['Orbitron']">
                        Team Registration
                    </h1>
                    {!isSuccess && (
                        <>
                            <p className="text-white/60">Step {step} of 3</p>
                            <div className="w-64 h-2 bg-white/10 rounded-full mx-auto mt-4 overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                                    initial={{ width: "33%" }}
                                    animate={{ width: `${(step / 3) * 100}%` }}
                                    transition={{ duration: 0.5 }}
                                />
                            </div>
                        </>
                    )}
                </div>

                <motion.div
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                >
                    {isSuccess ? (
                        <SuccessView onHome={() => navigate("/")} />
                    ) : (
                        <>
                            <AnimatePresence custom={direction} mode="wait">
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                                    >
                                        <h2 className="text-2xl font-bold text-white mb-6">Team Leader Details</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <InputField label="Team Name" name="teamName" value={formData.teamName} onChange={handleChange} error={errors.teamName} placeholder="Enter your team name" />
                                            <InputField label="Leader Name" name="leaderName" value={formData.leaderName} onChange={handleChange} error={errors.leaderName} placeholder="Enter leader's full name" />
                                            <InputField label="Leader Phone" name="leaderPhone" value={formData.leaderPhone} onChange={handleChange} error={errors.leaderPhone} placeholder="10-digit mobile number" />
                                            <InputField label="Leader Email" name="leaderEmail" value={formData.leaderEmail} onChange={handleChange} error={errors.leaderEmail} placeholder="Enter email address" />
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                                    >
                                        <h2 className="text-2xl font-bold text-white mb-6">Team Members Details</h2>
                                        <div className="space-y-8 h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                                            {/* Member 2 */}
                                            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                                <h3 className="text-lg font-semibold text-purple-300 mb-4">Member 2</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    <InputField label="Name" name="member2Name" value={formData.member2Name} onChange={handleChange} error={errors.member2Name} placeholder="Name" />
                                                    <InputField label="Phone" name="member2Phone" value={formData.member2Phone} onChange={handleChange} error={errors.member2Phone} placeholder="Phone" />
                                                    <InputField label="Email" name="member2Email" value={formData.member2Email} onChange={handleChange} error={errors.member2Email} placeholder="Email" />
                                                </div>
                                            </div>
                                            {/* Member 3 */}
                                            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                                <h3 className="text-lg font-semibold text-purple-300 mb-4">Member 3</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    <InputField label="Name" name="member3Name" value={formData.member3Name} onChange={handleChange} error={errors.member3Name} placeholder="Name" />
                                                    <InputField label="Phone" name="member3Phone" value={formData.member3Phone} onChange={handleChange} error={errors.member3Phone} placeholder="Phone" />
                                                    <InputField label="Email" name="member3Email" value={formData.member3Email} onChange={handleChange} error={errors.member3Email} placeholder="Email" />
                                                </div>
                                            </div>
                                            {/* Member 4 */}
                                            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                                <h3 className="text-lg font-semibold text-purple-300 mb-4">Member 4</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    <InputField label="Name" name="member4Name" value={formData.member4Name} onChange={handleChange} error={errors.member4Name} placeholder="Name" />
                                                    <InputField label="Phone" name="member4Phone" value={formData.member4Phone} onChange={handleChange} error={errors.member4Phone} placeholder="Phone" />
                                                    <InputField label="Email" name="member4Email" value={formData.member4Email} onChange={handleChange} error={errors.member4Email} placeholder="Email" />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                                    >
                                        <h2 className="text-2xl font-bold text-white mb-6">Final Confirmation</h2>
                                        <div className="space-y-6">
                                            <InputField label="College Name" name="collegeName" value={formData.collegeName} onChange={handleChange} error={errors.collegeName} placeholder="Enter your college name" />

                                            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-4">
                                                <label className="text-white text-lg">Human Verification</label>
                                                <div className="text-3xl font-bold text-purple-400 tracking-widest bg-black/30 px-6 py-2 rounded-lg">
                                                    {captcha.q} = ?
                                                </div>
                                                <input
                                                    type="number"
                                                    name="captchaInput"
                                                    value={formData.captchaInput}
                                                    onChange={handleChange}
                                                    placeholder="Enter Result"
                                                    className="w-32 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white text-center focus:outline-none focus:border-purple-500"
                                                />
                                                {errors.captchaInput && <span className="text-red-400 text-sm">{errors.captchaInput}</span>}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="mt-8 flex justify-between">
                                {step > 1 && (
                                    <button
                                        onClick={prevStep}
                                        className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold transition-all border border-white/10"
                                    >
                                        Back
                                    </button>
                                )}
                                {step < 3 ? (
                                    <button
                                        onClick={nextStep}
                                        className="ml-auto px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold shadow-lg shadow-purple-900/30 transition-all transform hover:scale-105"
                                    >
                                        Next Step
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSubmit}
                                        className="ml-auto px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold shadow-lg shadow-green-900/30 transition-all transform hover:scale-105"
                                    >
                                        Submit Registration
                                    </button>
                                )}
                            </div>
                        </>
                    )}

                </motion.div>
            </div>
        </div>
    );
};

export default Register;
