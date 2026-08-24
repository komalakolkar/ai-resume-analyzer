import * as React from "react";
import { useState } from "react";
import UploadButton from "./UploadButton";

interface UploadBoxProps {
  onFileSelect  : (file : File) => void;
}

const UploadBox = ({onFileSelect} : UploadBoxProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event : React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragging(true)
  }
  const handleDragLeave = () => {
    setIsDragging(false);
  }

  const handleDrop = (event : React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];

    if(file){
      onFileSelect(file);
    }
  }
  return <div className={`upload-box ${isDragging ? "dragging" : ""}`}
  onDragOver={handleDragOver}
  onDragLeave = {handleDragLeave}
  onDrop = {handleDrop}
  >
    <p>Drag and drop your resume here</p>
    <p>OR</p>
    <UploadButton onFileSelect={onFileSelect}/>
  </div>
}

export default UploadBox;