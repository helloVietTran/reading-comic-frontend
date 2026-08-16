import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTimes } from '@fortawesome/free-solid-svg-icons';
import { useSelector } from 'react-redux';

const PrimaryListItem = ({
  data,
  hasDeleteBtn,
  hasViewCount,
  handleDeleteReadingHistory,
}) => {
  const { darkTheme } = useSelector((state) => state.theme);

  if (!data || typeof data !== 'object') {
    return null;
  }

  const storyPath = data.slug && data.id ? `/story/${data.slug}/${data.id}` : '#';
  const newestChapter = Number.isFinite(Number(data.newestChapter))
    ? Number(data.newestChapter)
    : 0;
  const chaptersRead = Array.isArray(data.chaptersRead)
    ? data.chaptersRead.filter((chapter) => Number.isFinite(Number(chapter)))
    : [];

  return (
    <div
      className={`${darkTheme ? 'dark' : ''} relative !py-2.5 overflow-hidden border-t border-gray-300 capitalize"`}
    >
      <Link to={storyPath}>
        <img
          alt={data.slug || 'story'}
          className="absolute h-[55px] w-[55px] object-cover rounded-xs"
          src={data.imgSrc || ''}
        />
      </Link>

      <div className="pl-16">
        <Link to={storyPath} className="link-colored !text-sm">
          {data.name || 'Truyện'}
        </Link>
        <div className="flex-space-between-center mt-1">
          <Link to={`${storyPath}/chap-${newestChapter}`}>
            <span
              className={hasDeleteBtn ? 'read-chapter' : 'dark:!text-gray-200'}
            >
              Chap{' '}
              {!hasDeleteBtn ? newestChapter : Math.max(0, ...chaptersRead)}
            </span>
          </Link>
          {!hasDeleteBtn && !hasViewCount && (
            <time className="time-text !text-xs dark:!text-gray-200">
              {data.updatedAt || ''}
            </time>
          )}
          {hasDeleteBtn && (
            <Link
              className="link-colored !text-xs italic hover:underline flex centered-icon-text"
              onClick={() => handleDeleteReadingHistory?.(data.id)}
            >
              <FontAwesomeIcon icon={faTimes} />
              Xóa
            </Link>
          )}
          {hasViewCount && (
            <span className="text-[#666] dark:text-white text-xs italic !pr-2 flex centered-icon-text">
              <FontAwesomeIcon icon={faEye} />
              {data.viewCount ?? 0}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
PrimaryListItem.propTypes = {
  data: PropTypes.object,
  hasDeleteBtn: PropTypes.bool,
  hasViewCount: PropTypes.bool,
  handleDeleteReadingHistory: PropTypes.func,
};
export default PrimaryListItem;
