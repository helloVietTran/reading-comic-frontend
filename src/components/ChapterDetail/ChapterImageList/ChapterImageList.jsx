import PropTypes from 'prop-types';
import Image from '@/components/Image/Image';

const ChapterImageList = ({ data }) => {
  console.log(data)
  return (
    <>
      {data.data.reverse().map((item) => {
        return (
          <Image src={item.fileUrl} key={item.fileName} alt={item.fileName} />
        );
      })}
    </>
  );
};

ChapterImageList.propTypes = {
  data: PropTypes.object.isRequired,
};

export default ChapterImageList;
