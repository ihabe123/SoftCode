'use client'
import {Input} from "@/components/ui/input";
import React, {useState} from "react";
import {Label} from "@/components/ui/label";
import {Check, Images} from "lucide-react";
interface Props {
    onLogoChange : (logo:File) => void
}
export const LoadImage = ({onLogoChange}:Props) => {
    const [file,setFile] = useState<File|null>(null)
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {


                setFile(selectedFile)
                onLogoChange(selectedFile);

        }
    };

    return (
        <div className="w-full py-5 border rounded-xl  flex-col items-center justify-center">
            {/* Label is clickable and triggers the hidden file input */}
            <label
                htmlFor="fileInput" // Links the label with the file input by ID
                className="w-full h-full flex items-center justify-center text-white cursor-pointer"
            >
                <input
                    className="hidden"
                    type="file"
                    accept='image/*'
                    onChange={handleFileChange}
                    id="fileInput"
                />

                {file ? (
                    <div className='space-y-5'>
                        <Check size={60} className='mx-auto' color='#22C55E' />
                        <p className='text-gray-500 text-sm dark:text-gray-400'>your logo was loaded successfully</p>
                    </div>
                ) : (
                    <div className='space-y-5'>
                        <Images size={60} className='mx-auto' color='#6B7280'/>
                        <p className='text-gray-500 text-sm dark:text-gray-400'>load your logo company here</p>
                    </div>
                )}

            </label>
        </div>
    );
};