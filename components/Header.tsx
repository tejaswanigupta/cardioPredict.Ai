
import React from 'react';

const HeartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="py-6 sm:py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center text-center sm:text-left">
                <HeartIcon />
                <div className="sm:ml-4 mt-2 sm:mt-0">
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
                        CardioPredict AI
                    </h1>
                    <p className="mt-1 text-slate-500">
                        AI-Powered Heart Disease Risk Assessment
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;
