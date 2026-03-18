import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CaseCalendar = ({ cases }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  // Calendar helper functions
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day) => {
    const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(selected);
  };

  const getCasesForDate = (date) => {
    if (!date) return [];
    return cases.filter((caseItem) => {
      const caseDate = caseItem.dueDate ? new Date(caseItem.dueDate) : null;
      return (
        caseDate &&
        caseDate.getDate() === date.getDate() &&
        caseDate.getMonth() === date.getMonth() &&
        caseDate.getFullYear() === date.getFullYear()
      );
    });
  };

  // Generate calendar days
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthDays = [];

  for (let i = 0; i < firstDay; i++) {
    monthDays.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    monthDays.push(i);
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">
          {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handlePrevMonth}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-gray-600 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-2">
        {monthDays.map((day, index) => {
          const isCurrentDay =
            day &&
            day === new Date().getDate() &&
            currentDate.getMonth() === new Date().getMonth() &&
            currentDate.getFullYear() === new Date().getFullYear();

          const isSelectedDay =
            selectedDate &&
            day &&
            day === selectedDate.getDate() &&
            currentDate.getMonth() === selectedDate.getMonth() &&
            currentDate.getFullYear() === selectedDate.getFullYear();

          const casesOnDay = day ? getCasesForDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day)) : [];

          return (
            <button
              key={index}
              onClick={() => day && handleDateClick(day)}
              disabled={!day}
              className={`p-2 rounded-lg text-sm font-medium transition-colors relative ${
                !day
                  ? "bg-transparent cursor-default"
                  : isSelectedDay
                  ? "bg-[#1F7A63] text-white"
                  : isCurrentDay
                  ? "bg-blue-100 text-blue-900 border-2 border-blue-500"
                  : casesOnDay.length > 0
                  ? "bg-orange-100 text-orange-900 hover:bg-orange-200"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              <div>{day}</div>
              {casesOnDay.length > 0 && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-1">
                  {casesOnDay.slice(0, 2).map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-1 bg-red-500 rounded-full"
                    ></div>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Date Cases */}
      {selectedDate && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-3">
            {selectedDate.toLocaleDateString('default', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h4>
          <div className="space-y-2">
            {getCasesForDate(selectedDate).length === 0 ? (
              <p className="text-sm text-gray-500">No cases due on this date</p>
            ) : (
              getCasesForDate(selectedDate).map((caseItem, idx) => (
                <div
                  key={idx}
                  className="p-2 bg-red-50 border border-red-200 rounded-lg"
                >
                  <p className="text-sm font-medium text-red-900">
                    {caseItem.title || `Case ${idx + 1}`}
                  </p>
                  <p className="text-xs text-red-700">Due today</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseCalendar;
