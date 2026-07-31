import { useState } from "react";

function UploadResume() {
  const [file, setFile] = useState(null);

  function handleFileChange(event) {
    setFile(event.target.files[0]);
  }

  function handleUpload() {
    if (!file) {
      alert("Please select a file.");
      return;
    }

    alert("Resume selected successfully!");
  }

  return (
    <div
      style={{
        marginTop: "30px",
      }}
    >
      <h2>Upload Resume</h2>

      <input
        type="file"
        onChange={handleFileChange}
      />

      <br />
      <br />

      {file && (
        <p>
          Selected File:
          <strong> {file.name}</strong>
        </p>
      )}

      <button onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
}

export default UploadResume;