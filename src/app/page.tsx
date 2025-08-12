'use client';

import type { ChangeEvent } from 'react';
import { useState } from 'react';
import LinkList from '@/components/LinkList';
import LinkTextarea from '@/components/LinkTextarea';
import { generateButtonStyle, indexPageContainerStyle, linkContainerStyle } from './styles.css';

export default function IndexPage() {
  const [linkText, setLinkText] = useState('');
  const [modifiedLinkText, setModifiedLinkText] = useState<string[]>([]);

  const onChangeLinkText = (e: ChangeEvent) => {
    const { value } = e.target as HTMLTextAreaElement;
    setLinkText(value);
  };

  /**
   * 링크가 포함된 줄 글을 string[]으로 가공함.
   * 1. 퀘이사존 텍스트와 링크를 제거함.
   * 2. 줄바꿈을 기준으로 문자열을 분리한 후 링크가 포함된 텍스트만 필터링.
   * 3. 가공된 string[]을 sort 한 후 리턴.
   * @param text
   */
  const modifyLink = (text: string) => {
    const removeQuasarZone = text
      .replace(/퀘이사존/g, '')
      .replace(/https:\/\/quasarzone\.com\//g, '')
      .replace(/https:\/\/quasarzone\.com/g, '');
    const linkList = removeQuasarZone.split('\n').filter((link) => link.includes('https://'));
    return linkList.sort();
  };

  const onClickGenerateButton = () => {
    setModifiedLinkText(modifyLink(linkText));
  };

  const LinkTextWithLineBreak = modifiedLinkText.join('\n');

  return (
    <div className={indexPageContainerStyle}>
      <div className={linkContainerStyle}>
        <LinkTextarea
          name="input-link-text"
          value={linkText}
          onChange={onChangeLinkText}
        />
        <LinkTextarea
          name="modified-link-text"
          value={LinkTextWithLineBreak}
          readonly
        />
        <LinkList linkList={modifiedLinkText} />
      </div>
      <button
        type="button"
        id="generate"
        className={generateButtonStyle}
        onClick={onClickGenerateButton}
      >
        생성
      </button>
    </div>
  );
}
