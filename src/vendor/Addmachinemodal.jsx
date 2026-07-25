import { useState } from "react";
import { X, Loader2, Upload, ImageIcon } from "lucide-react";

const STATUS_OPTIONS = ["AVAILABLE", "IN_USE", "MAINTENANCE", "UNAVAILABLE"];

const INITIAL_FORM = {
    machineCode: "",
    machineName: "",
    make: "",
    model: "",
    serialNumber: "",
    categoryName: "",
    hourlyRate: "",
    quantity: "",
    status: "AVAILABLE",
    active: true,
};

function Field({ label, children, required }) {
    return (
        <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-gray-700">
                {label}
                {required && <span className="text-red-500"> *</span>}
            </span>
            {children}
        </label>
    );
}

const inputClass =
    "w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-400 focus:bg-white";

export default function AddMachineModal({ onClose, onSubmit, submitting }) {
    const [form, setForm] = useState(INITIAL_FORM);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [formError, setFormError] = useState(null);

    const handleChange = (field) => (e) => {
        const value =
            e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    // Resizes/compresses an image file in the browser so large photos (e.g. from
    // a phone camera, often 3-8MB) fit under the backend's multipart size limit.
    // Scales down to a max dimension and re-encodes as JPEG at reduced quality.
    const compressImage = (file, { maxDimension = 1600, quality = 0.8 } = {}) =>
        new Promise((resolve, reject) => {
            const img = new Image();
            const objectUrl = URL.createObjectURL(file);

            img.onload = () => {
                URL.revokeObjectURL(objectUrl);

                let { width, height } = img;
                if (width > maxDimension || height > maxDimension) {
                    const scale = maxDimension / Math.max(width, height);
                    width = Math.round(width * scale);
                    height = Math.round(height * scale);
                }

                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                canvas.getContext("2d").drawImage(img, 0, 0, width, height);

                canvas.toBlob(
                    (blob) => {
                        if (!blob) {
                            reject(new Error("Image compression failed."));
                            return;
                        }
                        const compressedFile = new File(
                            [blob],
                            file.name.replace(/\.[^.]+$/, "") + ".jpg",
                            { type: "image/jpeg" }
                        );
                        resolve(compressedFile);
                    },
                    "image/jpeg",
                    quality
                );
            };

            img.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error("Could not read image file."));
            };

            img.src = objectUrl;
        });

    const MAX_UPLOAD_BYTES = 1 * 1024 * 1024; // 1MB — adjust to match your server's actual limit

    const handleImageChange = async (e) => {
        const file = e.target.files?.[0] || null;
        if (!file) {
            setImageFile(null);
            setImagePreview(null);
            return;
        }

        setFormError(null);

        try {
            let finalFile = file;

            // Only compress if the original is already over the limit — avoids
            // needlessly re-encoding small images.
            if (file.size > MAX_UPLOAD_BYTES) {
                finalFile = await compressImage(file);

                // If it's still too big after compression, try once more at a
                // smaller max dimension / lower quality before giving up.
                if (finalFile.size > MAX_UPLOAD_BYTES) {
                    finalFile = await compressImage(file, { maxDimension: 1000, quality: 0.6 });
                }

                if (finalFile.size > MAX_UPLOAD_BYTES) {
                    setFormError(
                        "This image is too large even after compression. Please choose a smaller photo."
                    );
                    return;
                }
            }

            setImageFile(finalFile);
            setImagePreview(URL.createObjectURL(finalFile));
        } catch (err) {
            console.error("Image processing failed:", err);
            setFormError("Could not process that image. Please try a different file.");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormError(null);

        if (!form.machineCode.trim() || !form.machineName.trim()) {
            setFormError("Machine code and machine name are required.");
            return;
        }

        const payload = {
            ...form,
            hourlyRate: form.hourlyRate === "" ? 0 : Number(form.hourlyRate),
            quantity: form.quantity === "" ? 0 : Number(form.quantity),
        };

        onSubmit(payload, imageFile);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                    <h2 className="text-lg font-bold text-gray-900">Add Machine</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="px-6 py-5">
                    {formError && (
                        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
                            {formError}
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label="Machine Code" required>
                            <input
                                type="text"
                                value={form.machineCode}
                                onChange={handleChange("machineCode")}
                                placeholder="e.g. EXC-001"
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Machine Name" required>
                            <input
                                type="text"
                                value={form.machineName}
                                onChange={handleChange("machineName")}
                                placeholder="e.g. Hydraulic Excavator"
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Make">
                            <input
                                type="text"
                                value={form.make}
                                onChange={handleChange("make")}
                                placeholder="e.g. Caterpillar"
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Model">
                            <input
                                type="text"
                                value={form.model}
                                onChange={handleChange("model")}
                                placeholder="e.g. 320D"
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Serial Number">
                            <input
                                type="text"
                                value={form.serialNumber}
                                onChange={handleChange("serialNumber")}
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Category">
                            <input
                                type="text"
                                value={form.categoryName}
                                onChange={handleChange("categoryName")}
                                placeholder="e.g. Earthmoving"
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Hourly Rate (₹)">
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={form.hourlyRate}
                                onChange={handleChange("hourlyRate")}
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Quantity">
                            <input
                                type="number"
                                min="0"
                                step="1"
                                value={form.quantity}
                                onChange={handleChange("quantity")}
                                className={inputClass}
                                disabled={submitting}
                            />
                        </Field>

                        <Field label="Status">
                            <select
                                value={form.status}
                                onChange={handleChange("status")}
                                className={inputClass}
                                disabled={submitting}
                            >
                                {STATUS_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>
                                        {opt.replace("_", " ")}
                                    </option>
                                ))}
                            </select>
                        </Field>

                        <Field label="Active">
                            <label className="flex h-[38px] items-center gap-2 text-sm text-gray-600">
                                <input
                                    type="checkbox"
                                    checked={form.active}
                                    onChange={handleChange("active")}
                                    disabled={submitting}
                                    className="h-4 w-4 rounded border-gray-300"
                                />
                                Listed as active
                            </label>
                        </Field>
                    </div>

                    {/* Image upload */}
                    <div className="mt-5">
                        <span className="text-sm font-medium text-gray-700">Machine Image</span>
                        <div className="mt-1.5 flex items-center gap-4">
                            <label
                                className={`flex h-24 w-24 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-gray-200 text-gray-400 transition hover:border-indigo-300 hover:text-indigo-400 ${submitting ? "pointer-events-none opacity-50" : ""
                                    }`}
                            >
                                {imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="h-full w-full rounded-xl object-cover"
                                    />
                                ) : (
                                    <>
                                        <ImageIcon className="h-6 w-6" />
                                        <span className="text-[11px]">No image</span>
                                    </>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    disabled={submitting}
                                    className="hidden"
                                />
                            </label>

                            <label
                                className={`flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 ${submitting ? "pointer-events-none opacity-50" : ""
                                    }`}
                            >
                                <Upload className="h-4 w-4" />
                                {imageFile ? "Change file" : "Upload file"}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    disabled={submitting}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>

                    {/* Footer actions */}
                    <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={submitting}
                            className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                        >
                            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                            {submitting ? "Saving..." : "Add Machine"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}