import { useState } from "react";
//import UploadButton from "../components/upload/UploadButton";
import FileInfo from "../components/upload/FileInfo";
import UploadBox from "../components/upload/UploadBox";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

const UploadResume = () => {
  const [selectedFile , setSelectFile] = useState<File | null>(null);
  const [error , setError] = useState("");

  const handleFileSelect = (file:File) => {
    setError("");

    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setError("Please upload a PDF, DOC, or DOCX file.");
      return;
    }

    if(file.size > MAX_FILE_SIZE)
    {
      setError("File Size should not exceed 5 MB.");
      return;
    }
    setSelectFile(file);
  }
  return (
    <div>
      <UploadBox onFileSelect={handleFileSelect}/>
      <FileInfo file = {selectedFile} onRemove = {() => setSelectFile(null)}/>

      {error && <p>{error}</p>}
    </div>
  )
}
export default UploadResume