import { createContext, useContext, useState, useEffect } from 'react';
import { mockMemories, mockUsers } from '../data/mockData';

const MemoryContext = createContext();

export const useMemory = () => {
  const context = useContext(MemoryContext);
  if (!context) {
    throw new Error('useMemory must be used within a MemoryProvider');
  }
  return context;
};

export const MemoryProvider = ({ children }) => {
  const [memories, setMemories] = useState([]);
  const [users, setUsers] = useState(mockUsers);
  const [savedMemories, setSavedMemories] = useState([]);

  useEffect(() => {
    // Load memories from localStorage or use mock data
    const storedMemories = localStorage.getItem('memories');
    if (storedMemories) {
      setMemories(JSON.parse(storedMemories));
    } else {
      setMemories(mockMemories);
    }

    // Load saved memories
    const storedSaved = localStorage.getItem('savedMemories');
    if (storedSaved) {
      setSavedMemories(JSON.parse(storedSaved));
    }
  }, []);

  const saveMemoriesToStorage = (updatedMemories) => {
    localStorage.setItem('memories', JSON.stringify(updatedMemories));
    setMemories(updatedMemories);
  };

  const addMemory = (memoryData) => {
    const newMemory = {
      id: memories.length + 1,
      ...memoryData,
      likes: [],
      comments: [],
      timestamp: new Date().toISOString(),
    };
    const updatedMemories = [newMemory, ...memories];
    saveMemoriesToStorage(updatedMemories);
    return newMemory;
  };

  const updateMemory = (memoryId, updates) => {
    const updatedMemories = memories.map((memory) =>
      memory.id === memoryId ? { ...memory, ...updates } : memory
    );
    saveMemoriesToStorage(updatedMemories);
  };

  const deleteMemory = (memoryId) => {
    const updatedMemories = memories.filter((memory) => memory.id !== memoryId);
    saveMemoriesToStorage(updatedMemories);
  };

  const likeMemory = (memoryId, userId) => {
    const updatedMemories = memories.map((memory) => {
      if (memory.id === memoryId) {
        const likes = memory.likes.includes(userId)
          ? memory.likes.filter((id) => id !== userId)
          : [...memory.likes, userId];
        return { ...memory, likes };
      }
      return memory;
    });
    saveMemoriesToStorage(updatedMemories);
  };

  const addComment = (memoryId, userId, text) => {
    const updatedMemories = memories.map((memory) => {
      if (memory.id === memoryId) {
        const newComment = {
          id: memory.comments.length + 1,
          userId,
          text,
          timestamp: new Date().toISOString(),
        };
        return { ...memory, comments: [...memory.comments, newComment] };
      }
      return memory;
    });
    saveMemoriesToStorage(updatedMemories);
  };

  const deleteComment = (memoryId, commentId) => {
    const updatedMemories = memories.map((memory) => {
      if (memory.id === memoryId) {
        return {
          ...memory,
          comments: memory.comments.filter((c) => c.id !== commentId),
        };
      }
      return memory;
    });
    saveMemoriesToStorage(updatedMemories);
  };

  const saveMemory = (memoryId) => {
    const updated = savedMemories.includes(memoryId)
      ? savedMemories.filter((id) => id !== memoryId)
      : [...savedMemories, memoryId];
    setSavedMemories(updated);
    localStorage.setItem('savedMemories', JSON.stringify(updated));
  };

  const followUser = (currentUserId, targetUserId) => {
    const updatedUsers = users.map((user) => {
      if (user.id === currentUserId) {
        const following = user.following.includes(targetUserId)
          ? user.following.filter((id) => id !== targetUserId)
          : [...user.following, targetUserId];
        return { ...user, following };
      }
      if (user.id === targetUserId) {
        const followers = user.followers.includes(currentUserId)
          ? user.followers.filter((id) => id !== currentUserId)
          : [...user.followers, currentUserId];
        return { ...user, followers };
      }
      return user;
    });
    setUsers(updatedUsers);
  };

  const getMemoryById = (id) => {
    return memories.find((memory) => memory.id === parseInt(id));
  };

  const getUserById = (id) => {
    return users.find((user) => user.id === id);
  };

  const getMemoriesByUser = (userId) => {
    return memories.filter((memory) => memory.creatorId === userId);
  };

  const value = {
    memories,
    users,
    savedMemories,
    addMemory,
    updateMemory,
    deleteMemory,
    likeMemory,
    addComment,
    deleteComment,
    saveMemory,
    followUser,
    getMemoryById,
    getUserById,
    getMemoriesByUser,
  };

  return <MemoryContext.Provider value={value}>{children}</MemoryContext.Provider>;
};
