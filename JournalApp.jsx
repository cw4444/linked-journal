import React, { useState } from 'react';
import { Calendar, ChevronRight, BookOpen, Star, Search, Video, PlusCircle, CheckSquare, X } from 'lucide-react';

const JournalApp = () => {
  // State for active view
  const [activeView, setActiveView] = useState('daily');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [significantEntries, setSignificantEntries] = useState([]);

  // Example data structure
  const [journalData, setJournalData] = useState({
    daily: [
      { id: 1, date: 'May 2, 2025', content: 'Discussed the Nosedive episode of Black Mirror and how eerily similar it is to modern social media...', isSignificant: true },
      { id: 2, date: 'May 1, 2025', content: 'Started a new project with Windsurf to predict celebrity meltdowns. The model needs work but the concept is fun.', isSignificant: false }
    ],
    weekly: [
      { id: 101, week: 'Week 18, 2025', content: 'Focused on creative AI projects and avoided LinkedIn entirely. Mental health improved 200%.', significantFromDaily: [1] }
    ],
    monthly: [
      { id: 201, month: 'April 2025', content: 'Completed the Karl Urban simulator and tested with obscure historical questions.', significantFromWeekly: [] }
    ],
    quarterly: [
      { id: 301, quarter: 'Q2 2025', content: 'Moving away from performative tech and focusing on projects that bring personal joy.', significantFromMonthly: [] }
    ],
    yearly: [
      { id: 401, year: '2025', content: 'Year of creative coding and digital minimalism.', significantFromQuarterly: [] }
    ],
    resonance: [
      { id: 501, date: 'April 29, 2025', content: 'Find that article about quantum compilers from Black Mirror and how they might theoretically work.', linkedTo: ['daily', 'weekly'], source: 'TV Show' },
      { id: 502, date: 'April 28, 2025', content: '"...potential looks like risk when you\'re a spreadsheet in somebody\'s monday morning staff meeting." - Really hit home about corporate culture.', linkedTo: ['quarterly'], source: 'Twitter' }
    ],
    calendar: [
      { id: 601, date: 'May 15, 2025', title: 'Virtual coding jam with friends', time: '19:00', details: 'Working on vibe coding projects together' },
      { id: 602, date: 'May 22, 2025', title: 'Dog park with Claude & ChatGPT', time: '16:30', details: 'Bring the literary essays for the birds' }
    ]
  });

  // Toggle significance of an entry
  const toggleSignificance = (entryId, section) => {
    const updatedData = {...journalData};
    const entryIndex = updatedData[section].findIndex(entry => entry.id === entryId);

    if (entryIndex !== -1) {
      updatedData[section][entryIndex].isSignificant = !updatedData[section][entryIndex].isSignificant;
      setJournalData(updatedData);

      // If marked as significant, add to next level up
      if (updatedData[section][entryIndex].isSignificant) {
        addToNextReviewLevel(updatedData[section][entryIndex], section);
      }
    }
  };

  // Add significant entry to the next review level
  const addToNextReviewLevel = (entry, currentLevel) => {
    // Map of levels and their next higher level
    const nextLevelMap = {
      'daily': 'weekly',
      'weekly': 'monthly',
      'monthly': 'quarterly',
      'quarterly': 'yearly'
    };

    if (nextLevelMap[currentLevel]) {
      // Update significant entries collection
      setSignificantEntries([...significantEntries, {
        id: entry.id,
        content: entry.content,
        fromLevel: currentLevel,
        toLevel: nextLevelMap[currentLevel]
      }]);
    }
  };

  // Show YouTube summary modal
  const showYouTubeSummary = () => {
    setModalContent(
      <div>
        <h3 className="text-lg font-bold mb-2">YouTube Video Summary</h3>
        <p className="mb-4">Instead of a raw transcript, here's a concise summary of key points:</p>
        <ul className="list-disc pl-5 mb-4">
          <li>Main topic: Building creative AI projects without social pressure</li>
          <li>Key insight: Personal projects lead to more innovative thinking</li>
          <li>Practical advice: Use Windsurf for prototype development</li>
          <li>Timestamp 14:22 - Discussion of "vibe coding" methodology</li>
        </ul>
        <button
          onClick={() => setShowModal(false)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    );
    setShowModal(true);
  };

  // Render appropriate view based on activeView state
  const renderView = () => {
    const views = {
      daily: (
        <div>
          <h2 className="text-xl font-bold mb-4">Daily Journal - May 2, 2025</h2>
          <div className="mb-6">
            <textarea
              className="w-full p-4 border rounded-md"
              rows="10"
              placeholder="What's on your mind today?"
              defaultValue={journalData.daily[0]?.content}
            />
            <div className="flex items-center mt-2">
              <button
                className={`flex items-center mr-4 ${journalData.daily[0]?.isSignificant ? 'text-yellow-500' : 'text-gray-400'}`}
                onClick={() => toggleSignificance(1, 'daily')}
              >
                <Star className="w-5 h-5 mr-1" />
                <span>Mark as Significant</span>
              </button>
              <button
                className="flex items-center text-blue-500"
                onClick={() => setActiveView('weekly')}
              >
                <ChevronRight className="w-5 h-5 mr-1" />
                <span>Go to Weekly Review</span>
              </button>
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">Previous Entries</h3>
          <div className="border rounded-md p-4 mb-4">
            <div className="flex justify-between">
              <h4 className="font-medium">May 1, 2025</h4>
              <button
                className={`${journalData.daily[1]?.isSignificant ? 'text-yellow-500' : 'text-gray-400'}`}
                onClick={() => toggleSignificance(2, 'daily')}
              >
                <Star className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2">{journalData.daily[1]?.content}</p>
          </div>
        </div>
      ),

      weekly: (
        <div>
          <h2 className="text-xl font-bold mb-4">Weekly Review - Week 18, 2025</h2>
          <div className="mb-6">
            <textarea
              className="w-full p-4 border rounded-md"
              rows="8"
              placeholder="Reflect on your week..."
              defaultValue={journalData.weekly[0]?.content}
            />
            <div className="flex justify-between mt-2">
              <div className="flex">
                <button
                  className="flex items-center text-blue-500 mr-4"
                  onClick={() => setActiveView('daily')}
                >
                  <ChevronRight className="w-5 h-5 mr-1 transform rotate-180" />
                  <span>Back to Daily</span>
                </button>
                <button
                  className="flex items-center text-blue-500"
                  onClick={() => setActiveView('monthly')}
                >
                  <ChevronRight className="w-5 h-5 mr-1" />
                  <span>Go to Monthly Review</span>
                </button>
              </div>
              <button
                className={`flex items-center ${journalData.weekly[0]?.isSignificant ? 'text-yellow-500' : 'text-gray-400'}`}
                onClick={() => toggleSignificance(101, 'weekly')}
              >
                <Star className="w-5 h-5 mr-1" />
                <span>Mark as Significant</span>
              </button>
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">Significant Items from Daily Entries</h3>
          <div className="border rounded-md p-4">
            <div className="flex justify-between">
              <h4 className="font-medium">May 2, 2025</h4>
              <button className="text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2">{journalData.daily[0]?.content}</p>
          </div>
        </div>
      ),

      monthly: (
        <div>
          <h2 className="text-xl font-bold mb-4">Monthly Review - May 2025</h2>
          <div className="mb-6">
            <textarea
              className="w-full p-4 border rounded-md"
              rows="8"
              placeholder="Monthly reflection..."
              defaultValue=""
            />
            <div className="flex justify-between mt-2">
              <div className="flex">
                <button
                  className="flex items-center text-blue-500 mr-4"
                  onClick={() => setActiveView('weekly')}
                >
                  <ChevronRight className="w-5 h-5 mr-1 transform rotate-180" />
                  <span>Back to Weekly</span>
                </button>
                <button
                  className="flex items-center text-blue-500"
                  onClick={() => setActiveView('quarterly')}
                >
                  <ChevronRight className="w-5 h-5 mr-1" />
                  <span>Go to Quarterly Review</span>
                </button>
              </div>
              <button
                className="flex items-center text-gray-400"
              >
                <Star className="w-5 h-5 mr-1" />
                <span>Mark as Significant</span>
              </button>
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">Significant Items from Weekly Reviews</h3>
          <div className="border rounded-md p-4 mb-4 bg-gray-50 text-gray-500 flex justify-center items-center">
            <p>No significant items yet</p>
          </div>

          <h3 className="text-lg font-bold mb-2">Previous Monthly Reviews</h3>
          <div className="border rounded-md p-4">
            <div className="flex justify-between">
              <h4 className="font-medium">April 2025</h4>
              <button
                className={`${journalData.monthly[0]?.isSignificant ? 'text-yellow-500' : 'text-gray-400'}`}
                onClick={() => toggleSignificance(201, 'monthly')}
              >
                <Star className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2">{journalData.monthly[0]?.content}</p>
          </div>
        </div>
      ),

      quarterly: (
        <div>
          <h2 className="text-xl font-bold mb-4">Quarterly Review - Q2 2025</h2>
          <div className="mb-6">
            <textarea
              className="w-full p-4 border rounded-md"
              rows="8"
              placeholder="Quarterly reflection..."
              defaultValue={journalData.quarterly[0]?.content}
            />
            <div className="flex justify-between mt-2">
              <div className="flex">
                <button
                  className="flex items-center text-blue-500 mr-4"
                  onClick={() => setActiveView('monthly')}
                >
                  <ChevronRight className="w-5 h-5 mr-1 transform rotate-180" />
                  <span>Back to Monthly</span>
                </button>
                <button
                  className="flex items-center text-blue-500"
                  onClick={() => setActiveView('yearly')}
                >
                  <ChevronRight className="w-5 h-5 mr-1" />
                  <span>Go to Yearly Review</span>
                </button>
              </div>
              <button
                className={`flex items-center ${journalData.quarterly[0]?.isSignificant ? 'text-yellow-500' : 'text-gray-400'}`}
                onClick={() => toggleSignificance(301, 'quarterly')}
              >
                <Star className="w-5 h-5 mr-1" />
                <span>Mark as Significant</span>
              </button>
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">Linked Resonance Items</h3>
          <div className="border rounded-md p-4">
            <div className="flex justify-between">
              <h4 className="font-medium">From Twitter - April 28, 2025</h4>
              <div className="flex">
                <span className="text-xs bg-gray-200 rounded px-2 py-1 mr-2">Twitter</span>
                <button className="text-red-500">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className="mt-2 italic">{journalData.resonance[1]?.content}</p>
            <div className="mt-2 text-sm text-blue-500">
              Linked to: Quarterly Review
            </div>
          </div>
        </div>
      ),

      yearly: (
        <div>
          <h2 className="text-xl font-bold mb-4">Yearly Review - 2025</h2>
          <div className="mb-6">
            <textarea
              className="w-full p-4 border rounded-md"
              rows="10"
              placeholder="Annual reflection..."
              defaultValue={journalData.yearly[0]?.content}
            />
            <div className="flex mt-2">
              <button
                className="flex items-center text-blue-500 mr-4"
                onClick={() => setActiveView('quarterly')}
              >
                <ChevronRight className="w-5 h-5 mr-1 transform rotate-180" />
                <span>Back to Quarterly</span>
              </button>
              <button
                className="flex items-center text-blue-500"
                onClick={() => setActiveView('calendar')}
              >
                <Calendar className="w-5 h-5 mr-1" />
                <span>Go to Calendar</span>
              </button>
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">Significant Items from Quarterly Reviews</h3>
          <div className="border rounded-md p-4 mb-4 bg-gray-50 text-gray-500 flex justify-center items-center">
            <p>No significant items yet</p>
          </div>
        </div>
      ),

      calendar: (
        <div>
          <h2 className="text-xl font-bold mb-4">2025 Calendar</h2>
          <div className="flex mb-4">
            <button
              className="flex items-center text-blue-500 mr-4"
              onClick={() => setActiveView('yearly')}
            >
              <ChevronRight className="w-5 h-5 mr-1 transform rotate-180" />
              <span>Back to Yearly Review</span>
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-6">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center font-medium p-2">
                {day}
              </div>
            ))}
            {[...Array(35)].map((_, i) => {
              const day = i - 3; // Offset to start on correct day of week
              return (
                <div
                  key={i}
                  className={`border rounded-md p-2 h-24 ${day > 0 && day <= 31 ? 'hover:bg-gray-50 cursor-pointer' : 'bg-gray-100'}`}
                  onClick={() => day === 15 || day === 22 ? setActiveView('daily') : null}
                >
                  {day > 0 && day <= 31 && (
                    <>
                      <div className="text-right text-sm">{day}</div>
                      {day === 15 && (
                        <div className="mt-1 text-xs p-1 bg-blue-100 rounded truncate">
                          19:00 - Virtual coding jam
                        </div>
                      )}
                      {day === 22 && (
                        <div className="mt-1 text-xs p-1 bg-green-100 rounded truncate">
                          16:30 - Dog park with Claude & ChatGPT
                        </div>
                      )}
                    </>
                  )}
                </div>
              )
            })}
          </div>

          <h3 className="text-lg font-bold mb-2">Upcoming Events</h3>
          <div className="border rounded-md p-4 mb-4">
            <div className="flex justify-between">
              <div>
                <h4 className="font-medium">May 15, 2025 - 19:00</h4>
                <p className="font-bold mt-1">Virtual coding jam with friends</p>
              </div>
              <button className="text-blue-500">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2">{journalData.calendar[0]?.details}</p>
          </div>

          <div className="border rounded-md p-4">
            <div className="flex justify-between">
              <div>
                <h4 className="font-medium">May 22, 2025 - 16:30</h4>
                <p className="font-bold mt-1">Dog park with Claude & ChatGPT</p>
              </div>
              <button className="text-blue-500">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2">{journalData.calendar[1]?.details}</p>
          </div>
        </div>
      ),

      resonance: (
        <div>
          <h2 className="text-xl font-bold mb-4">Resonance Journal</h2>
          <div className="mb-6">
            <div className="flex mb-2">
              <input
                type="text"
                className="flex-grow p-2 border rounded-md mr-2"
                placeholder="Add a new resonance note..."
              />
              <button className="bg-blue-500 text-white p-2 rounded-md">
                <PlusCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="bg-gray-200 rounded-full px-3 py-1 text-sm cursor-pointer hover:bg-gray-300">TV Show</span>
              <span className="bg-gray-200 rounded-full px-3 py-1 text-sm cursor-pointer hover:bg-gray-300">Twitter</span>
              <span className="bg-gray-200 rounded-full px-3 py-1 text-sm cursor-pointer hover:bg-gray-300">Book</span>
              <span className="bg-gray-200 rounded-full px-3 py-1 text-sm cursor-pointer hover:bg-gray-300">Article</span>
              <span className="bg-gray-200 rounded-full px-3 py-1 text-sm cursor-pointer hover:bg-gray-300">Conversation</span>
              <span className="bg-blue-100 rounded-full px-3 py-1 text-sm cursor-pointer hover:bg-blue-200">+ Add Tag</span>
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">Recent Resonance Notes</h3>
          <div className="border rounded-md p-4 mb-4">
            <div className="flex justify-between">
              <h4 className="font-medium">April 29, 2025</h4>
              <div className="flex">
                <span className="text-xs bg-gray-200 rounded px-2 py-1 mr-2">TV Show</span>
                <button className="text-blue-500">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className="mt-2">{journalData.resonance[0]?.content}</p>
            <div className="mt-2 text-sm text-blue-500">
              Linked to: Daily Journal, Weekly Review
            </div>
          </div>

          <div className="border rounded-md p-4">
            <div className="flex justify-between">
              <h4 className="font-medium">April 28, 2025</h4>
              <div className="flex">
                <span className="text-xs bg-gray-200 rounded px-2 py-1 mr-2">Twitter</span>
                <button className="text-blue-500">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className="mt-2 italic">{journalData.resonance[1]?.content}</p>
            <div className="mt-2 text-sm text-blue-500">
              Linked to: Quarterly Review
            </div>
          </div>
        </div>
      )
    };

    return views[activeView] || views.daily;
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b">
        <h1 className="text-2xl font-bold">Linked Journal</h1>
        <div className="flex items-center">
          <div className="relative mr-4">
            <input
              type="text"
              placeholder="Search journals..."
              className="pl-8 pr-4 py-2 border rounded-md w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
          </div>
          <button
            className="flex items-center text-blue-500"
            onClick={showYouTubeSummary}
          >
            <Video className="w-5 h-5 mr-1" />
            <span>YouTube Summary</span>
          </button>
        </div>
      </div>

      {/* Sidebar and Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <div className="w-48 pr-6">
          <ul>
            <li className="mb-2">
              <button
                className={`flex items-center w-full px-3 py-2 rounded-md ${activeView === 'daily' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveView('daily')}
              >
                <CheckSquare className="w-5 h-5 mr-2" />
                <span>Daily</span>
              </button>
            </li>
            <li className="mb-2">
              <button
                className={`flex items-center w-full px-3 py-2 rounded-md ${activeView === 'weekly' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveView('weekly')}
              >
                <CheckSquare className="w-5 h-5 mr-2" />
                <span>Weekly</span>
              </button>
            </li>
            <li className="mb-2">
              <button
                className={`flex items-center w-full px-3 py-2 rounded-md ${activeView === 'monthly' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveView('monthly')}
              >
                <CheckSquare className="w-5 h-5 mr-2" />
                <span>Monthly</span>
              </button>
            </li>
            <li className="mb-2">
              <button
                className={`flex items-center w-full px-3 py-2 rounded-md ${activeView === 'quarterly' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveView('quarterly')}
              >
                <CheckSquare className="w-5 h-5 mr-2" />
                <span>Quarterly</span>
              </button>
            </li>
            <li className="mb-2">
              <button
                className={`flex items-center w-full px-3 py-2 rounded-md ${activeView === 'yearly' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveView('yearly')}
              >
                <CheckSquare className="w-5 h-5 mr-2" />
                <span>Yearly</span>
              </button>
            </li>
            <li className="mb-2">
              <button
                className={`flex items-center w-full px-3 py-2 rounded-md ${activeView === 'calendar' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveView('calendar')}
              >
                <Calendar className="w-5 h-5 mr-2" />
                <span>Calendar</span>
              </button>
            </li>
            <li className="mb-2">
              <button
                className={`flex items-center w-full px-3 py-2 rounded-md ${activeView === 'resonance' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveView('resonance')}
              >
                <BookOpen className="w-5 h-5 mr-2" />
                <span>Resonance</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white rounded-lg p-6 border">
          {renderView()}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full">
            {modalContent}
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalApp;
