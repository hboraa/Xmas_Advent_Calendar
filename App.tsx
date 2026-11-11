import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import './index.css';
import { SnowEffect } from './components/SnowEffect';
import { MBTITest } from './components/MBTITest';
import { CalendarView } from './components/CalendarView';
import { UserProfile } from './types';
import { MBTI_RESULTS, DAY_STYLES } from './constants';
import { saveUser, getUser } from './services/mockBackend';
import { Button } from './components/Button';
// getRecommendedProduct import removed

// Decorative tiles shown on the intro screen
const INTRO_PREVIEW_TILES = [9, 10, 14, 4, 25].map((day) => DAY_STYLES[day - 1]);

// Calendar Page Wrapper
const CalendarPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // Check if the current user is the owner
    const myId = localStorage.getItem('my_santa_id');
    const isOwner = myId === id;

    useEffect(() => {
        if (id) {
            const user = getUser(id);
            if (user) {
                setProfile(user);
            }
        }
        setLoading(false);
    }, [id]);

    if (loading) return null;

    if (!profile) {
        return (
            <div className="flex flex-col items-center justify-center h-screen text-white p-6 text-center bg-[#B71C1C]">
                <div className="text-6xl mb-4">😢</div>
                <h2 className="text-2xl font-bold mb-2">캘린더를 찾을 수 없어요</h2>
                <p className="text-[#FDFBF7]/70 mb-8">존재하지 않거나 삭제된 캘린더입니다.</p>
                <Button onClick={() => navigate('/')} variant="outline">
                    내 캘린더 만들러 가기
                </Button>
            </div>
        );
    }

    return (
        <CalendarView
            user={profile}
            isOwner={isOwner}
            onShare={() => { }} // Logic handled inside CalendarView
        />
    );
};

// Home Page (Intro + Test + Result)
const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState<'intro' | 'test' | 'result'>('intro');
    const [createdUser, setCreatedUser] = useState<UserProfile | null>(null);

    const handleTestComplete = (profile: UserProfile) => {
        saveUser(profile);
        localStorage.setItem('my_santa_id', profile.id); // Login as this user
        setCreatedUser(profile);
        setMode('result');
    };

    const mbtiResult = createdUser ? MBTI_RESULTS[createdUser.mbti] : null;

    return (
        <div className="min-h-screen bg-[#B71C1C] text-white flex flex-col items-center relative overflow-hidden">

            {/* Intro Screen */}
            {mode === 'intro' && (
                <div className="z-10 flex flex-col items-center justify-center h-full min-h-screen p-6 text-center animate-fade-in max-w-md">
                    {/* Mini Calendar Preview */}
                    <div className="grid grid-cols-5 gap-2 mb-8">
                        {INTRO_PREVIEW_TILES.map((tile, i) => (
                            <div
                                key={tile.day}
                                className={`relative w-12 h-12 rounded-lg border-b-4 flex items-center justify-center text-xl shadow-lg ${tile.color} ${i % 2 === 0 ? '-rotate-6' : 'rotate-6'}`}
                            >
                                <span className="absolute top-0.5 left-1 font-display text-[10px] leading-none">{tile.day}</span>
                                {tile.icon || '🎁'}
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#0F172A]/20 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-xl">
                        <div className="text-6xl mb-6 animate-bounce">🎅</div>
                        <h1 className="text-4xl font-display mb-2 drop-shadow-md">
                            마음 배달<br />산타의 25일
                        </h1>
                        <p className="text-[#FDFBF7]/80 mb-8 font-light leading-relaxed">
                            나만의 크리스마스 유형을 알아보고<br />
                            친구들과 따뜻한 메시지를 주고받아요.
                        </p>
                        <Button fullWidth onClick={() => setMode('test')} className="shadow-xl">
                            시작하기
                        </Button>
                    </div>

                    <p className="mt-8 font-handwriting text-[#FFD700]/90 text-sm">
                        12월 1일부터 25일까지, 매일 한 칸씩 열어보세요 ✨
                    </p>
                </div>
            )}

            {/* Test Screen */}
            {mode === 'test' && (
                <div className="z-10 w-full h-full min-h-screen">
                    <MBTITest onComplete={handleTestComplete} />
                </div>
            )}

            {/* Result Screen */}
            {mode === 'result' && createdUser && mbtiResult && (
                <div className="z-10 flex flex-col items-center justify-center min-h-screen p-6 w-full max-w-md animate-fade-in">
                    <h2 className="text-xl text-[#FFD700] font-handwriting mb-4">나의 크리스마스 유형은?</h2>

                    <div className="bg-[#FDFBF7] text-gray-900 w-full rounded-3xl p-8 shadow-2xl text-center relative mb-8 border-4 border-[#0F172A]">
                        {/* Stamp Effect */}
                        <div className="absolute top-4 right-4 border-2 border-[#D32F2F] text-[#D32F2F] rounded-full w-16 h-16 flex items-center justify-center transform rotate-12 opacity-80 font-display text-xs">
                            SANTA<br />CERTIFIED
                        </div>

                        <div className="text-6xl mb-4">
                            {/* Simple mapping for visual icons based on type name logic or random */}
                            {createdUser.mbti.includes('E') ? '🎄' : '🕯️'}
                        </div>

                        {/* MBTI Code Display */}
                        <div className="text-xl font-black text-[#D32F2F] mb-1 tracking-widest">
                            {createdUser.mbti}
                        </div>

                        <h3 className="text-2xl font-bold mb-6 break-keep">
                            {mbtiResult.name}
                        </h3>

                        <div className="text-left bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6">
                            <p className="whitespace-pre-wrap break-keep text-sm leading-relaxed text-gray-600 font-medium">
                                {mbtiResult.description}
                            </p>
                        </div>

                        <div className="bg-[#0F172A] text-white p-4 rounded-xl mb-2">
                            <div className="text-xs text-gray-400 mb-1">나와 찰떡인 선물</div>
                            <div className="flex flex-col gap-3">
                                <div className="font-bold text-lg text-[#FFD700]">
                                    {mbtiResult.compatibleGift}
                                </div>
                                <div className="flex gap-2">
                                    <a
                                        href={`https://gift.kakao.com/search/result?query=${encodeURIComponent(mbtiResult.compatibleGift)}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 bg-[#FEE500] text-black text-[10px] py-2 rounded-lg font-bold text-center hover:bg-[#FDD835]"
                                    >
                                        카카오 선물하기
                                    </a>
                                    <a
                                        href={`https://shop.29cm.co.kr/search?keyword=${encodeURIComponent(mbtiResult.compatibleGift)}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 bg-white text-black text-[10px] py-2 rounded-lg font-bold text-center hover:bg-gray-200"
                                    >
                                        29CM 구경하기
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Button
                        fullWidth
                        variant="cream"
                        onClick={() => navigate(`/calendar/${createdUser.id}`)}
                        className="shadow-xl"
                    >
                        내 캘린더 보러가기 →
                    </Button>
                </div>
            )}
        </div>
    );
};

const App: React.FC = () => {
    return (
        <HashRouter>
            <div className="relative min-h-screen font-body text-gray-900 bg-[#0F172A]">
                <SnowEffect />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/calendar/:id" element={<CalendarPage />} />
                </Routes>
            </div>
        </HashRouter>
    );
};

export default App;
