import React, { useRef, useState } from 'react';
import { UploadIcon, FileIcon } from './icons';

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    disabled: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, disabled }) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            onFileSelect(file);
        }
    };
    
    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
            onFileSelect(file);
            if(fileInputRef.current) {
                fileInputRef.current.files = event.dataTransfer.files;
            }
        }
    };

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };
    
    const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
    };

    return (
        <div className="w-full max-w-lg">
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onClick={() => !disabled && fileInputRef.current?.click()}
                className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg transition-colors duration-300 ${
                    disabled ? 'cursor-not-allowed bg-gray-200' : 'cursor-pointer hover:bg-gray-100'
                } ${ isDragging ? 'border-cyan-500 bg-cyan-50' : 'border-gray-300'}`}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf"
                    className="hidden"
                    disabled={disabled}
                />
                {selectedFile ? (
                    <div className="text-center">
                        <FileIcon className="w-16 h-16 mx-auto text-cyan-500"/>
                        <p className="mt-2 text-gray-700">{selectedFile.name}</p>
                        <p className="text-sm text-gray-500">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                    </div>
                ) : (
                    <div className="text-center text-gray-500">
                        <UploadIcon className="w-16 h-16 mx-auto"/>
                        <p className="mt-2 font-semibold">Drop PDF here or <span className="text-cyan-600">click to browse</span></p>
                        <p className="text-sm text-gray-400">Maximum file size: 10MB</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FileUpload;