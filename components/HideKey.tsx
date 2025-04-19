import React, { useState } from 'react';
import { Button } from './ui/button';
import { Check, Clipboard, EyeIcon } from 'lucide-react';
import { toast } from 'sonner';

const CopySecretKey = ({ secretKey }:{secretKey:string}) => {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(secretKey as string)
      .then(() => {
        setIsCopied(true);
        toast.success('Secret key copied to clipboard!');
        setTimeout(() => setIsCopied(false), 2000); 
      })
      .catch(err => console.error('Failed to copy: ', err));
  };

  return (
    <div className="w-fit  h-6 rounded-md bg-gray-700 text-white relative  px-3 flex items-center">
      <span className="truncate mr-4">
        {secretKey.slice(0,2) + '*'.repeat(secretKey.length - 4) }
      </span>
      <Button
        className="absolute right-3 h-full flex items-center justify-center p-1"
        variant="ghost"
        onClick={copyToClipboard}
      >
        {!isCopied ? <Clipboard size={20} /> : <Check size={20} />}
      </Button>
    </div>
  );
};

export default CopySecretKey;
