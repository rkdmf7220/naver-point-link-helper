import { useState } from 'react';
import { anchorStyle, linkItemStyle } from '@/components/styles.css';

type IProps = {
  link: string;
  index: number;
};

function LinkItem({ link, index }: IProps) {
  const [isClicked, setIsClicked] = useState(false);

  const onClickLink = () => {
    setIsClicked(true);
  };

  return (
    <li className={`${linkItemStyle} ${isClicked ? 'is-clicked' : ''}`}>
      <a
        href={link}
        target="_blank"
        className={anchorStyle}
        onClick={onClickLink}
      >
        {'링크 ' + index}
      </a>
    </li>
  );
}

export default LinkItem;
