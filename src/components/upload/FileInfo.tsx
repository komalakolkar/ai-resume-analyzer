interface FileInfoProps {
  file : File | null;
}

const FileInfo = ({ file }:FileInfoProps) => {

  if(!file)
  {
    return null;
  }

  const fileSizeInMB = (file.size/ (1024/1024)).toFixed(2);
  return (
    <div className="file-info">
    <p>{file.name}</p>
    <p>{fileSizeInMB} MB</p>
    <p>{file.type}</p>
  </div>
  )
  
}

export default FileInfo;