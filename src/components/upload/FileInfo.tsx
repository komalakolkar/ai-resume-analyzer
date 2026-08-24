interface FileInfoProps {
  file : File | null;
  onRemove : () => void;
}

const FileInfo = ({ file , onRemove }:FileInfoProps) => {

  if(!file)
  {
    return null;
  }

  const fileSizeInMB = (file.size/ (1024/1024)).toFixed(2);
  return (
    <div className="file-info">
      <div>
      <p>{file.name}</p>
      <p>{fileSizeInMB} MB</p>
      <p>{file.type}</p>
      </div>
      <button className = "upload-button" type="button" onClick={onRemove}>Remove</button>
    

  </div>
  )
  
}

export default FileInfo;