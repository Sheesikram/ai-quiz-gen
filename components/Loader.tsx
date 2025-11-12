import React from 'react';

interface LoaderProps {
    message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-100/50 rounded-lg">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-t-4 border-cyan-500"></div>
            <p className="mt-4 text-lg text-cyan-700">{message}</p>
        </div>
    );
};

export default Loader;