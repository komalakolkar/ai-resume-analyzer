interface UploadButtonProps {
  onFileSelect: (file: File) => void;
}

const UploadButton = ({ onFileSelect }: UploadButtonProps) => {
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      onFileSelect(file);
    }
    event.target.value = "";
  };

  return (
    <label className="upload-button">
      Choose Resume

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        hidden
      />
    </label>
  );
};

export default UploadButton;