import React from "react";

export default function ImageUpload({ value, onChange, label, required, disabled }) {
  return (
    <div className="image-upload">
      <label>
        {label}
        <input
          type="file"
          accept="image/*"
          required={required}
          disabled={disabled}
          onChange={e => {
            if (e.target.files && e.target.files[0]) {
              onChange(e.target.files[0]);
            }
          }}
        />
      </label>
      {value && (
        <div className="image-upload-preview">
          {typeof value === "string"
            ? <img src={value} alt="Preview" style={{ maxHeight: 50, marginTop: 8 }} />
            : <img src={URL.createObjectURL(value)} alt="Preview" style={{ maxHeight: 50, marginTop: 8 }} />
          }
        </div>
      )}
    </div>
  );
}