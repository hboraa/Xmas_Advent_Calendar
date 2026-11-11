import React, { useEffect, useState, useMemo } from 'react';
import { Message } from '../types';
import { markMessageAsOpened } from '../services/mockBackend';
import { ALL_GIFT_KEYWORDS, DAILY_IMAGES, GIFT_CATEGORY_IMAGES, GIFT_KEYWORDS } from '../constants';

interface ReadMessageModalProps {
    messages: Message[];
    userMbti: string;
    userName: string;
    onClose: () => void;
    recipientId: string;
}

export const ReadMessageModal: React.FC<ReadMessageModalProps> = ({ messages, userName, onClose, recipientId }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentMessage = messages[currentIndex];

    // Select a STABLE random gift keyword based on the day (1 per day, unique if possible)
    // We can use the day number as an index: (day - 1) % length
    // This ensures every user gets the same recommendation on Day X, but it is simple.
    // User asked "daily different, not duplicated across days".
    // Since ALL_GIFT_KEYWORDS has ~20 items, we might wrap around if not enough.
    const recommendedKeyword = useMemo(() => {
        if (!currentMessage) return "";
        const index = (currentMessage.day - 1) % ALL_GIFT_KEYWORDS.length;
        return ALL_GIFT_KEYWORDS[index];
    }, [currentMessage?.day]);

    // Find Category for the keyword to select specific image
    const categoryImage = useMemo(() => {
        if (!recommendedKeyword) return GIFT_CATEGORY_IMAGES['Fun']; // Default

        // Find which category array contains the keyword
        const category = Object.keys(GIFT_KEYWORDS).find(key =>
            GIFT_KEYWORDS[key as keyof typeof GIFT_KEYWORDS].includes(recommendedKeyword)
        );

        return category ? GIFT_CATEGORY_IMAGES[category] : GIFT_CATEGORY_IMAGES['Fun'];
    }, [recommendedKeyword]);

    const dailyImage = useMemo(() => {
        if (!currentMessage) return "";
        // Use day-1 index, fallback to modulo if out of bounds
        const idx = currentMessage.day - 1;
        return DAILY_IMAGES[idx] || DAILY_IMAGES[idx % DAILY_IMAGES.length];
    }, [currentMessage?.day]);


    useEffect(() => {
        if (!currentMessage) return;

        // Mark as read immediately when opened
        markMessageAsOpened(recipientId, currentMessage.day);

    }, [currentMessage?.day, recipientId]);

    if (!currentMessage) return null;

    const handleNext = () => {
        if (currentIndex < messages.length - 1) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    const encodedKeyword = encodeURIComponent(recommendedKeyword);

    // If there is NO user content (e.g. system message only), we show the daily card message?
    // The current logic passes `messages`. If it's a real user message, we show it.
    // If it's empty, CalendarView won't open this modal.
    // But maybe the user wrote a message.
    // The user requested: "Card message also daily different create with Nano Banana".
    // Maybe they want the *Daily Message* to be shown IN ADDITION or AS the background?
    // Let's assume we show the daily card message at the top or bottom as a "Today's Quote".

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative w-full max-w-md bg-[#FDFBF7] text-gray-900 rounded-3xl shadow-2xl overflow-hidden animate-letter-open flex flex-col max-h-[90vh]">

                {/* Header - Postcard Style (Red, No Image as requested) */}
                <div className="bg-[#D32F2F] p-4 flex justify-between items-center text-white border-b-4 border-[#B71C1C] border-dashed shrink-0">
                    <h3 className="font-display text-2xl tracking-wide">
                        12월 {currentMessage.day}일
                    </h3>
                    <button onClick={onClose} className="text-white/80 hover:text-white">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto p-6 scrollbar-hide">

                    {/* Pagination Controls if multiple messages */}
                    {messages.length > 1 && (
                        <div className="flex justify-between items-center mb-4 bg-gray-100 rounded-full px-4 py-2">
                            <button
                                onClick={handlePrev}
                                disabled={currentIndex === 0}
                                className={`text-2xl font-bold ${currentIndex === 0 ? 'text-gray-300' : 'text-[#D32F2F]'}`}
                            >
                                &lt;
                            </button>
                            <span className="text-sm font-bold text-gray-600">
                                {currentIndex + 1} / {messages.length}
                            </span>
                            <button
                                onClick={handleNext}
                                disabled={currentIndex === messages.length - 1}
                                className={`text-2xl font-bold ${currentIndex === messages.length - 1 ? 'text-gray-300' : 'text-[#D32F2F]'}`}
                            >
                                &gt;
                            </button>
                        </div>
                    )}

                    <div className="mb-6 flex items-center gap-2">
                        <div className="text-sm text-gray-500">From.</div>
                        <div className="font-bold text-xl text-[#B71C1C] flex items-center gap-2">
                            {currentMessage.senderName}
                            {currentMessage.isAiGenerated && <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">AI 대필</span>}
                        </div>
                    </div>

                    {/* Daily Image */}
                    <div className="mb-6 rounded-xl overflow-hidden shadow-sm border border-gray-100 relative">
                        <img
                            src={dailyImage || currentMessage.imageUrl}
                            alt="Daily Theme"
                            className="w-full h-auto object-cover max-h-60"
                            onError={(e) => { e.currentTarget.parentElement!.style.display = 'none'; }}
                        />
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 min-h-[150px] mb-8 font-handwriting text-xl leading-relaxed whitespace-pre-wrap transition-all relative">
                        {currentMessage.content}
                    </div>

                    {/* Gift Recommendation Section */}
                    <div className="border-t border-dashed border-gray-300 pt-6">
                        <h4 className="font-display text-center text-[#2E7D32] text-lg mb-4">
                            🎁 {userName}님을 위한 추천 선물
                        </h4>

                        <div className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col gap-4 animate-fade-in text-center relative overflow-hidden shadow-sm">

                            <div className="px-6 pb-2 pt-2">
                                <div className="text-gray-600 mb-4">
                                    <span className="font-bold text-[#B71C1C] text-2xl tracking-tighter">
                                        {recommendedKeyword}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-2 w-full relative z-10">
                                    <a
                                        href={`https://gift.kakao.com/search/result?query=${encodedKeyword}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center bg-[#FEE500] text-black py-3 rounded-xl font-bold text-sm hover:bg-[#FDD835] transition-colors shadow-sm w-full"
                                    >
                                        카카오 선물하기
                                    </a>
                                    <a
                                        href={`https://shop.29cm.co.kr/search?keyword=${encodedKeyword}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center bg-black text-white py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors shadow-sm w-full"
                                    >
                                        29CM 구경하기
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};