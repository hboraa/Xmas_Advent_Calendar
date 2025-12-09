import React, { useState, useEffect } from 'react';
import { UserProfile, Message } from '../types';
import { getMessagesForDay, saveMessage, getMessageCount, getOpenedDays, hasGuestWrittenForDay, markGuestWrittenForDay } from '../services/mockBackend';
import { ReadMessageModal } from './ReadMessageModal';
import { WriteMessageModal } from './WriteMessageModal';
import { Button } from './Button';
import { DAY_STYLES, MBTI_RESULTS } from '../constants';

interface CalendarViewProps {
  user: UserProfile;
  isOwner: boolean;
  onShare: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ user, isOwner, onShare }) => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<'read' | 'write' | null>(null);
  const [currentMessages, setCurrentMessages] = useState<Message[]>([]);
  const [msgCount, setMsgCount] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [openedDays, setOpenedDays] = useState<number[]>([]);
  const [isPreviewMode, setIsPreviewMode] = useState(false); // To simulate guest view

  // Track which days the GUEST has written
  const [guestWrittenDays, setGuestWrittenDays] = useState<number[]>([]);

  // Simulation Date State (Default to Dec 1st for demo, or real date)
  const today = new Date();
  const initialDate = today.getMonth() === 11 ? today.getDate() : 1;
  const [simulatedDate, setSimulatedDate] = useState(initialDate);

  // Effective Owner State: If preview mode is on, act as guest
  const effectiveIsOwner = isOwner && !isPreviewMode;

  const refreshData = () => {
    setMsgCount(getMessageCount(user.id));
    setOpenedDays(getOpenedDays(user.id));

    // Update guest written status for all days
    const written = [];
    for (let i = 1; i <= 25; i++) {
      if (hasGuestWrittenForDay(user.id, i)) {
        written.push(i);
      }
    }
    setGuestWrittenDays(written);
  };

  useEffect(() => {
    refreshData();
  }, [user.id, modalMode, simulatedDate]);

  const handleDayClick = (day: number) => {
    if (effectiveIsOwner) {
      // Owner Mode: Can only open unlocked days
      if (day > simulatedDate) {
        // Locked click
        return;
      }
      const msgs = getMessagesForDay(user.id, day);
      setCurrentMessages(msgs);
      setSelectedDay(day);
      setModalMode('read');
    } else {
      // Guest Mode Logic
      if (day <= simulatedDate) {
        // Past Date -> Closed
        return;
      }
      if (guestWrittenDays.includes(day)) {
        // Already Written
        return;
      }

      // Future Available Date -> Write
      setSelectedDay(day);
      setModalMode('write');
    }
  };

  const handleWriteSubmit = (sender: string, content: string, isAi: boolean) => {
    if (!selectedDay) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderName: sender,
      content,
      isAiGenerated: isAi,
      day: selectedDay,
      isOpened: false
    };

    saveMessage(newMessage, user.id);
    markGuestWrittenForDay(user.id, selectedDay); // Mark as written

    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000); // Re-use toast for "Message Sent"
    setModalMode(null);
    refreshData();
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      prompt("링크를 복사해주세요:", url);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#B71C1C] pb-10 w-full relative">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-6 py-3 rounded-full z-50 animate-fade-in shadow-xl">
          {modalMode === 'write' ? '📮 메시지가 전달되었어요!' : '🔗 링크가 복사되었어요!'}
        </div>
      )}

      {/* Header Area */}
      <div className="w-full max-w-md px-6 pt-8 pb-4 text-center text-[#FDFBF7] relative z-10">
        {/* Guest View Toggle for Owner */}
        {isOwner && (
          <div className="absolute top-4 right-4 z-20">
            <div className="flex items-center gap-2 bg-black/20 rounded-full p-1 border border-white/20">
              <button
                onClick={() => setIsPreviewMode(false)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${!isPreviewMode ? 'bg-[#FDFBF7] text-[#B71C1C]' : 'text-[#FDFBF7]/60'}`}
              >
                나의 시점
              </button>
              <button
                onClick={() => setIsPreviewMode(true)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${isPreviewMode ? 'bg-[#FDFBF7] text-[#B71C1C]' : 'text-[#FDFBF7]/60'}`}
              >
                친구 시점
              </button>
            </div>
          </div>
        )}

        <div className="font-handwriting text-xl mb-1 opacity-90 text-[#FFD700]">We wish you a Merry Christmas</div>
        <h1 className="font-display text-5xl leading-tight mb-2 drop-shadow-md">
          2025 X-MAS<br />
          어드벤트 캘린더
        </h1>
        <p className="text-sm opacity-80 mb-6 font-bold">
          {user.name}님, 오늘은 어떤 선물이 있을까요?
        </p>

        {/* Tree Graphic */}
        <div className="text-6xl mb-4 animate-pulse">🎄</div>

        {/* Info Bar */}
        {/* Info Bar */}
        <div className="bg-black/20 backdrop-blur-md rounded-full px-5 py-2 inline-flex justify-center items-center border border-white/10 mb-6 mt-2">
          <div className="text-sm font-bold text-[#FDFBF7]/90">
            <span className="text-[#FFD700] mr-2">{user.mbti}</span>
            {MBTI_RESULTS[user.mbti]?.name || user.mbti}
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-md px-6 z-10">
        {Array.from({ length: 25 }, (_, i) => i + 1).map((day) => {
          const style = DAY_STYLES[day - 1];
          const isPast = day <= simulatedDate;
          const isToday = day === simulatedDate;

          // Logic for visual states
          let isOpenable = false;
          let isLocked = false;
          let isOpened = false;
          let isWritten = false;

          if (effectiveIsOwner) {
            // Owner logic
            if (day > simulatedDate) isLocked = true;
            else isOpenable = true;

            if (openedDays.includes(day)) isOpened = true;
          } else {
            // Guest logic
            if (day <= simulatedDate) {
              // Past days are closed for writing
              isLocked = true; // Visually disabled
            } else {
              isOpenable = true; // Future days are open for writing
            }

            if (guestWrittenDays.includes(day)) {
              isWritten = true;
              isOpenable = false; // Disable click if already written
            }
          }

          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              disabled={(!effectiveIsOwner && isLocked) || isWritten} // Guest cannot click past days or written days
              className={`
                relative aspect-square rounded-xl transition-all duration-300 transform
                flex flex-col items-center justify-center border-b-4
                ${isOpened
                  ? 'bg-[#FDFBF7] border-[#E5E7EB]'
                  : (isLocked && !effectiveIsOwner) // Past date for Guest
                    ? 'bg-gray-800 border-gray-900 opacity-60 cursor-not-allowed'
                    : (isWritten) // Written by Guest
                      ? 'bg-[#2E7D32] border-[#1B5E20]'
                      : isLocked // Locked for Owner
                        ? 'bg-[#9E2A2B] border-[#7F1D1D]'
                        : 'bg-[#D32F2F] border-[#B71C1C] hover:scale-105 active:scale-95 shadow-lg'
                }
              `}
            >
              {/* Day Number */}
              <span className={`absolute top-2 left-3 font-display text-xl ${isOpened ? 'text-[#D32F2F]' : 'text-[#FDFBF7]/90'}`}>
                {day}
              </span>

              {/* Center Icon */}
              <div className="text-3xl mt-2 filter drop-shadow-sm">
                {isWritten ? '✅' : (isOpened ? '💌' : (isLocked && effectiveIsOwner ? '🔒' : (style.icon || (day % 2 === 0 ? '🎁' : '🍪'))))}
              </div>

              {/* Guest Status Text */}
              {!effectiveIsOwner && (
                <div className="absolute bottom-2 text-[10px] font-bold">
                  {isWritten ? '작성완료' : (isLocked ? '마감' : '작성하기')}
                </div>
              )}

              {/* Owner 'Open' Indicator for Unread */}
              {effectiveIsOwner && !isLocked && !isOpened && (
                <div className="absolute bottom-2 right-2 w-2 h-2 bg-[#FFD700] rounded-full animate-ping"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Share Button (Only for Owner) */}
      {effectiveIsOwner && (
        <div className="w-full max-w-md px-6 mt-8 z-20 pb-8">
          <Button
            fullWidth
            onClick={handleShare}
            className="bg-[#FDFBF7] text-[#B71C1C] hover:bg-white"
          >
            친구에게 내 캘린더 공유하기 🔗
          </Button>
        </div>
      )}

      {/* Date Simulator (Dev Tool) - Optional, keep small at bottom */}
      <div className="mt-8 opacity-30 hover:opacity-100 transition-opacity flex flex-col items-center gap-2 z-20">
        <label className="text-xs text-white">📅 날짜 시뮬레이션 (개발용)</label>
        <input
          type="range"
          min="1"
          max="25"
          value={simulatedDate}
          onChange={(e) => setSimulatedDate(Number(e.target.value))}
          className="w-48 accent-[#FFD700]"
        />
        <span className="text-white text-xs">12월 {simulatedDate}일</span>

        {/* Reset Guest Button (For Testing) */}
        {!effectiveIsOwner && (
          <button
            onClick={() => {
              localStorage.removeItem('santa_app_guest_written');
              window.location.reload();
            }}
            className="mt-2 text-[10px] text-white/50 underline hover:text-white"
          >
            🔄 게스트 기록 초기화 (테스트용)
          </button>
        )}
      </div>

      {/* Modals */}
      {modalMode === 'read' && selectedDay && (
        <ReadMessageModal
          messages={currentMessages}
          userMbti={user.mbti}
          userName={user.name}
          recipientId={user.id}
          onClose={() => setModalMode(null)}
        />
      )}

      {modalMode === 'write' && selectedDay && (
        <WriteMessageModal
          recipientName={user.name}
          day={selectedDay}
          onClose={() => setModalMode(null)}
          onSubmit={handleWriteSubmit}
        />
      )}
    </div>
  );
};