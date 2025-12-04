import { motion } from "framer-motion";
import { useContext, useState, useEffect } from "react";
import UserContext from "../context/UserContext";

export default function Profile({ open }) {
    if (!open) return null;
    const { user } = useContext(UserContext)
    const [isEditing, setIsEditing] = useState(false);

    const [email, setEmail] = useState();
    const [username, setUsername] = useState();
    const [dob, setDob] = useState();
    const [userImg, setUserImg] = useState(null);


    
    const [imagePreview, setImagePreview] = useState();
    const [newPassword, setNewPassword] = useState("");

    const handleBackgroundClick = (e) => {
        if (e.target.id === "profile-overlay") onClose();
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        setUserImg(file);

        if (file) {
            const previewURL = URL.createObjectURL(file);
            setImagePreview(previewURL);
        }
    };
    const handleSave = () => {
        const updatedData = new FormData();
        updatedData.append("email", email);
        updatedData.append("username", username);
        updatedData.append("dateOfBirth", dob);

        if (userImg) updatedData.append("userImage", userImg);
        if (newPassword.trim() !== "") updatedData.append("password", newPassword);

        onUpdate(updatedData); // send to backend via parent
        setIsEditing(false);
    };

    useEffect(() => {
        if (!open) return;

        fetch(`http://localhost:8080/company/user/${user.email}`)
            .then(res => res.json())
            .then(data => {
                setEmail(data.email);
                setUsername(data.name);
                setDob(data.dateOfBirth);
                setImagePreview("http://localhost:8080/" + data.userImagePath);
            })
            .catch(err => console.error("Failed to load user", err));
    }, [open]);

    return (
        <div
            id="profile-overlay"
            onClick={handleBackgroundClick}
            className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50"
        >
            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative bg-[rgb(19,36,64)]/90 backdrop-blur-2xl max-w-sm w-full rounded-3xl p-8 border border-[rgb(22,71,106)] shadow-[0_0_40px_rgba(191,9,47,0.35)]"
            >
                <h2 className="text-3xl font-bold text-center mb-6 text-[rgb(191,9,47)]">
                    User Profile
                </h2>

                {/* IMAGE */}
                <div className="flex justify-center mb-5">
                    <img
                        src={imagePreview}
                        alt="Profile"
                        className="w-28 h-28 rounded-xl border border-[rgb(22,71,106)] object-cover shadow-md"
                    />
                </div>

                {isEditing && (
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full mb-4 text-white"
                    />
                )}

                {/* EMAIL */}
                <div className="mb-4">
                    <label className="text-sm text-white">Email</label>
                    <input
                        type="email"
                        disabled={!isEditing}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] 
                       bg-[rgb(19,36,64)] text-white outline-none 
                       focus:ring-2 focus:ring-[rgb(191,9,47)] disabled:opacity-50"
                    />
                </div>

                {/* USERNAME */}
                <div className="mb-4">
                    <label className="text-sm text-white">Username</label>
                    <input
                        type="text"
                        disabled={!isEditing}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] 
                       bg-[rgb(19,36,64)] text-white outline-none 
                       focus:ring-2 focus:ring-[rgb(191,9,47)] disabled:opacity-50"
                    />
                </div>

                {/* DOB */}
                <div className="mb-4">
                    <label className="text-sm text-white">Date of Birth</label>
                    <input
                        type="date"
                        disabled={!isEditing}
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] 
                       bg-[rgb(19,36,64)] text-white outline-none 
                       focus:ring-2 focus:ring-[rgb(191,9,47)] disabled:opacity-50"
                    />
                </div>

                {/* PASSWORD CHANGE */}
                {isEditing && (
                    <div className="mb-4">
                        <label className="text-sm text-white">New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                            className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] 
                         bg-[rgb(19,36,64)] text-white outline-none 
                         focus:ring-2 focus:ring-[rgb(191,9,47)]"
                        />
                    </div>
                )}

                {/* BUTTONS */}
                <div className="flex justify-between mt-6">
                    {!isEditing ? (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="px-5 py-2 bg-[rgb(59,151,151)] rounded-xl text-white font-semibold hover:brightness-110"
                        >
                            Edit
                        </button>
                    ) : (
                        <button
                            onClick={handleSave}
                            className="px-5 py-2 bg-[rgb(191,9,47)] rounded-xl text-white font-semibold hover:brightness-110"
                        >
                            Save
                        </button>
                    )}

                    <button
                        className="px-5 py-2 bg-gray-500 rounded-xl text-white font-semibold hover:brightness-110"
                    >
                        Logout
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
