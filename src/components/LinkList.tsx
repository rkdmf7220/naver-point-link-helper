import LinkItem from '@/components/LinkItem';
import { linkListStyle } from '@/components/styles.css';

type IProps = {
  linkList: string[];
};

function LinkList({ linkList }: IProps) {
  return (
    <ul className={linkListStyle}>
      {linkList.map((link, index) => (
        <LinkItem
          link={link}
          index={index}
          key={link + index}
        />
      ))}
    </ul>
  );
}

export default LinkList;
