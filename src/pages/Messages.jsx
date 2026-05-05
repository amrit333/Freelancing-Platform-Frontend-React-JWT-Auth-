import React from 'react';

const Messages = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-[600px] flex">
      <div className="w-1/3 border-r border-gray-100 flex flex-col">
        <div className="p-4 border-b border-gray-100 font-medium text-gray-900">
          Conversations
        </div>
        <div className="flex-1 overflow-y-auto p-4 flex items-center justify-center text-gray-500 text-sm">
          No conversations yet
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
        <p>Select a conversation to start messaging</p>
      </div>
    </div>
  );
};

export default Messages;
