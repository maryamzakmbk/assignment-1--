import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useMemory } from '../contexts/MemoryContext';

const MemoryCard = ({ memory }) => {
  const { currentUser } = useAuth();
  const { likeMemory, saveMemory, savedMemories, getUserById } = useMemory();
  
  const creator = getUserById(memory.creatorId);
  const isLiked = currentUser && memory.likes.includes(currentUser.id);
  const isSaved = currentUser && savedMemories.includes(memory.id);

  const handleLike = (e) => {
    e.preventDefault();
    if (currentUser) {
      likeMemory(memory.id, currentUser.id);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (currentUser) {
      saveMemory(memory.id);
    }
  };

  return (
    <Link to={`/memory/${memory.id}`} className="card hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={memory.image}
          alt={memory.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full text-sm font-medium">
          {memory.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Creator Info */}
        <div className="flex items-center space-x-2 mb-3">
          <img
            src={creator?.avatar}
            alt={creator?.name}
            className="w-8 h-8 rounded-full"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{creator?.name}</p>
            <p className="text-xs text-gray-500">{new Date(memory.date).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
          {memory.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {memory.description}
        </p>

        {/* Location */}
        {memory.location && (
          <div className="flex items-center text-sm text-gray-500 mb-3">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="line-clamp-1">{memory.location}</span>
          </div>
        )}

        {/* Tags */}
        {memory.tags && memory.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {memory.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-1 ${
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
              } transition`}
            >
              <svg className="w-5 h-5" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-sm">{memory.likes.length}</span>
            </button>

            <div className="flex items-center space-x-1 text-gray-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-sm">{memory.comments.length}</span>
            </div>
          </div>

          <button
            onClick={handleSave}
            className={`${
              isSaved ? 'text-primary-600' : 'text-gray-500 hover:text-primary-600'
            } transition`}
          >
            <svg className="w-5 h-5" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default MemoryCard;
